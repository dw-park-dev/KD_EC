package com.kdiwin.kdpp.login.controller;

import com.kdiwin.kdpp.login.dto.LoginResponse;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.login.service.CookieUtil;
import com.kdiwin.kdpp.login.service.LoginService;
import com.kdiwin.kdpp.login.service.OtpService;
import com.kdiwin.kdpp.system.annotation.SystemLog;
import com.kdiwin.kdpp.system.constant.SystemLogActionType;
import com.kdiwin.kdpp.system.entity.SystemLogDto;
import com.kdiwin.kdpp.system.service.SystemLogService;
import com.kdiwin.kdpp.util.Result;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import java.time.LocalDateTime;
import java.util.Map;

@Slf4j
@Controller
@RequiredArgsConstructor
public class LoginController {

    private final LoginService loginService;
    private final OtpService otpService;
    private final SystemLogService systemLogService;
    private final PasswordEncoder passwordEncoder;

    private static final String ANONYMOUS = "ANONYMOUS";

    @RequestMapping(value = "/login")
    @ResponseBody
    public Map<String, Object> login(@RequestBody Map<String, Object> param, HttpServletResponse httpServletResponse, HttpServletRequest httpServletRequest) {
        System.out.println("/login param:" + param);
        Result result = new Result();

        try {
            String username = (String) param.get("username");
            String password = (String) param.get("password");
            String otpCode = (String) param.get("otpCode");

            log.info("로그인 시도 - username: {}", username);

            LoginResponse loginResponse = loginService.authenticate(username, password, httpServletRequest);

            log.debug("loginResponse:" + loginResponse);

            result.setStatusMsg(Result.STATUS_SUCESS, "로그인 성공");
            result.setData("loginResponse", loginResponse);

            // 쿠키에 토큰 저장
            CookieUtil.addTokenCookie(httpServletResponse, loginResponse.getAccessToken());

            // 로그인 성공 시에만 로그 저장
            SystemLogDto systemLogDto = SystemLogDto.builder()
                    .memberId(username)
                    .actionTime(LocalDateTime.now())
                    .actionType(SystemLogActionType.LOGIN.name())
                    .requestUri(httpServletRequest.getRequestURI())
                    .ipAddress(getClientIp(httpServletRequest))
                    .browserInfo(httpServletRequest.getHeader("User-Agent"))
                    .status("SUCCESS")
                    .build();

            systemLogService.saveSystemLog(systemLogDto);

        } catch (BadCredentialsException e) {
            log.error("로그인 실패 - 잘못된 자격증명: {}", e.getMessage());
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "아이디와 패스워드를 확인하십시오.");

        } catch (UsernameNotFoundException e) {
            log.error("로그인 실패 - 사용자 없음: {}", e.getMessage());
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "아이디와 패스워드를 확인하십시오.");

        } catch (Exception e) {
            log.error("로그인 처리 중 시스템 오류: {}", e.getMessage());
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "처리도중 시스템 오류가 발생하였습니다.");
        }

        return result.getResult();
    }

    /**
     * 패스워드 변경용 OTP 전송
     */
    @RequestMapping(value = "/sendOTPForPasswordChange")
    @ResponseBody
    public Map<String, Object> sendOTPForPasswordChange(@RequestBody Map<String, Object> param) {
        Result result = new Result();

        try {
            String userId = (String) param.get("userId");
            String phoneNo = (String) param.get("phoneNo");
            phoneNo = phoneNo.replaceAll("-", "");

            String deviceId = (String) param.get("deviceId");

            if( loginService.verifyUserIdAndPhoneNo(userId, phoneNo) ) {
                otpService.generateAndSendOtp(userId, deviceId);
                result.setStatus(Result.STATUS_SUCESS);
            } else {
                result.setMsg(Result.STATUS_ERROR, "아이디와 핸드폰번호를 정확히 입력하시기 바랍니다.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "아이디와 핸드폰번호를 정확히 입력하시기 바랍니다.");  // 모의해킹 지적 사항으로 인해 동일 에러 메시지 던지게 수정
        }

        return result.getResult();
    }

    /**
     * 패스워드 변경용 OTP 검증
     */
    @RequestMapping(value = "/verifyOTPForPasswordChange")
    @ResponseBody
    public Map<String, Object> verifyOTPForPasswordChange(@RequestBody Map<String, Object> param) {
        Result result = new Result();

        try {
            String userId = (String) param.get("userId");
            String deviceId = (String) param.get("deviceId");
            String otpCode = (String) param.get("otpCode");
            String phoneNo = (String) param.get("phoneNo");

            // OTP 코드 검증
            if (!otpService.validateOtp(userId, deviceId, otpCode)) {
                result.setMsg(Result.STATUS_ERROR, "인증코드가 유효하지 않습니다");
                return result.getResult();
            }

            result.setStatus(Result.STATUS_SUCESS);

        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "OTP 검증 도중 오류가 발생하였습니다.");
        }

        return result.getResult();
    }

    /**
     *  OTP 검증 후 패스워드 변경
     */
    @RequestMapping(value = "/changePasswordWithOTP")
    @ResponseBody
    public Map<String, Object> changePasswordWithOTP(@RequestBody Map<String, Object> param, HttpServletRequest httpServletRequest) {
        Result result = new Result();

        try {
            String userId = (String) param.get("userId");
            String deviceId = (String) param.get("deviceId");
            String otpCode = (String) param.get("otpCode");
            String newPassword = (String) param.get("newPassword");

            // 비밀번호 암호화
            String encodedPassword = passwordEncoder.encode(newPassword);

            // 비밀번호 업데이트
            int updCnt = loginService.updatePasswordWithOTP(userId, deviceId, otpCode, encodedPassword);

            // 비밀번호 업데이트 로그 저장
            SystemLogDto systemLogDto = SystemLogDto.builder()
                    .memberId(userId)
                    .actionTime(LocalDateTime.now())
                    .actionType(SystemLogActionType.PWD_CHG_BY_OTP.name())
                    .requestUri(httpServletRequest.getRequestURI())
                    .ipAddress(getClientIp(httpServletRequest))
                    .browserInfo(httpServletRequest.getHeader("User-Agent"))
                    .status("SUCCESS")
                    .build();

            if( updCnt != 1 ) {
                result.setMsg(Result.STATUS_ERROR, "패스워드 저장 도중 오류가 발생하였습니다.");
                return result.getResult();
            }

            result.setStatus(Result.STATUS_SUCESS);

        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "패스워드 저장 도중 오류가 발생하였습니다.");
        }

        return result.getResult();
    }

    /**
     * 로그아웃 : JWT 토큰 삭제
     */
    @RequestMapping(value = "/api/main/logout")
    public @ResponseBody Map<String, Object> logout(HttpServletRequest request,
                                                    HttpServletResponse response, @AuthenticationPrincipal User user) throws Exception {
        Result result = new Result();

        String memberId = user.getUsername();
        String impersonatedBy = user.getImpersonatedBy();
        if ("null".equals(impersonatedBy)) {
            impersonatedBy = null;
        }

        System.out.println("logout memberId =" + memberId + ", impersonatedBy=" + impersonatedBy);

        try {
            // 쿠키에서 토큰 제거
            CookieUtil.removeTokenCookie(response);

            log.info("로그아웃!!!");

            // SecurityContext 초기화는 마지막에 수행
            SecurityContextHolder.clearContext();

            // 로그 저장
            SystemLogDto systemLogDto = SystemLogDto.builder()
                    .memberId(memberId)
                    .actionTime(LocalDateTime.now())
                    .actionType(SystemLogActionType.LOGOUT.name())
//                    .impersonatedBy(impersonatedBy)
                    .requestUri(request.getRequestURI())
                    .ipAddress(getClientIp(request))
                    .browserInfo(request.getHeader("User-Agent"))
                    .status("SUCCESS")
                    .build();

            systemLogService.saveSystemLog(systemLogDto);

            result.setStatusMsg(Result.STATUS_SUCESS, "정상적으로 로그아웃 되었습니다.");
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "로그아웃 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    private String getClientIp(HttpServletRequest request) {
        String ip = request.getHeader("X-Forwarded-For");
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("Proxy-Client-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("WL-Proxy-Client-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getRemoteAddr();
        }
        return ip;
    }


}
