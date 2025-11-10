package com.kdiwin.kdpp.common.controller;

import com.kdiwin.kdpp.login.dto.LoginResponse;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.login.service.CookieUtil;
import com.kdiwin.kdpp.login.service.LoginService;
import com.kdiwin.kdpp.system.constant.SystemLogActionType;
import com.kdiwin.kdpp.system.entity.SystemLogDto;
import com.kdiwin.kdpp.system.service.SystemLogService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.time.LocalDateTime;

@Slf4j
@Controller
public class InitController {

    @Autowired
    private LoginService loginService;

    @Autowired
    private SystemLogService systemLogService;

    @RequestMapping(value = "/", method = RequestMethod.GET)
    public String indexBase(HttpServletRequest request,
                            HttpServletResponse response,
                            Model model,
                            @RequestParam(required = false) String partnerCd,
                            @RequestParam(required = false) String loginType,
                            @RequestParam(required = false) String id) throws Exception {

        try {


            // 자동 로그인 파라미터가 있는 경우 처리
            if (partnerCd != null || id != null) {
                return handleAutoLogin(request, response, model, partnerCd,loginType, id);
            }

            model.addAttribute("contextPath", request.getContextPath());
            model.addAttribute("movePage", loginService.getLoginPage(request.getParameter("w2xPath")));
            log.debug("init controller model = {}", model);
            return "websquare/websquare.html";

        } catch (Exception e) {
            log.error("InitController 처리 중 오류 발생", e);
            model.addAttribute("errorMessage", "시스템 오류가 발생했습니다.");
            model.addAttribute("contextPath", request.getContextPath());
            return "error/system-error";
        }
    }

    /**
     * 자동 로그인 처리
     */
    private String handleAutoLogin(HttpServletRequest request,
                                   HttpServletResponse response,
                                   Model model,
                                   String partnerCd,
                                   String loginType,
                                   String id) {
        try {
            // 파라미터 검증
            String validationError = validateAutoLoginParams(partnerCd, loginType, id);
            if (validationError != null) {
                model.addAttribute("errorMessage", validationError);
                model.addAttribute("contextPath", request.getContextPath());
                return "error/login-error";
            }

            String loginId = partnerCd != null ? partnerCd + "_" + loginType : id;

            log.info("자동 로그인 처리 시작 - loginId: {}, type: {}", loginId, loginType);

            // 자동 로그인 수행
            LoginResponse loginResponse = loginService.autoAuthenticate(loginId, loginType, request);

            // 쿠키에 토큰 저장
            CookieUtil.addTokenCookie(response, loginResponse.getAccessToken());
//            User user = new User();
//            user.setLoginType(loginType);


            // 로그인 성공 로그 저장 TODO: pdw EC_SYSTEM_LOG 테이블 만들어서 저장하도록 추가해야함.
            SystemLogDto systemLogDto = SystemLogDto.builder()
                    .memberId(loginId)
                    .actionTime(LocalDateTime.now())
                    .actionType(SystemLogActionType.LOGIN.name())
                    .requestUri(request.getRequestURI())
                    .ipAddress(getClientIp(request))
                    .browserInfo(request.getHeader("User-Agent"))
                    .status("SUCCESS")
                    .build();

            systemLogService.saveSystemLog(systemLogDto);

            log.info("자동 로그인 성공 - loginId: {}, 메인페이지로 이동", loginId);

            // 로그인 성공 후 메인페이지로 (기존 로직과 동일)
            model.addAttribute("contextPath", request.getContextPath());
            model.addAttribute("movePage", loginService.getLoginPage(request.getParameter("w2xPath")));
            model.addAttribute("autoLogin", true); // 자동 로그인 플래그
            model.addAttribute("loginUser", loginResponse.getMemberId()); // 로그인된 사용자 정보

            return "websquare/websquare.html";

        } catch (IllegalArgumentException e) {
            log.warn("자동 로그인 실패 - 사용자 없음: {}", e.getMessage());
            model.addAttribute("errorMessage", e.getMessage());
            model.addAttribute("contextPath", request.getContextPath());
            return "error/login-error";

        } catch (Exception e) {
            log.error("자동 로그인 처리 중 오류 발생", e);
            model.addAttribute("errorMessage", "자동 로그인 처리 중 오류가 발생했습니다.");
            model.addAttribute("contextPath", request.getContextPath());
            return "error/system-error";
        }
    }

    private String validateAutoLoginParams(String partnerCd, String loginType, String id) {
        // 1. partnerCd와 id는 동시에 존재할 수 없다
        if (partnerCd != null && id != null) {
            return "partnerCd와 id는 동시에 사용할 수 없습니다.";
        }

        // 2. partnerCd가 존재할 때는 loginType이 null이 될 수 없고, 빈값이 될 수 없다
        if (partnerCd != null) {
            if (loginType == null || loginType.trim().isEmpty()) {
                return "partnerCd가 존재할 때는 loginType이 필수입니다.";
            }
        }

        // 3. id가 존재할 때는 loginType이 null이거나 빈값이어야 한다
        if (id != null) {
            if (loginType != null && !loginType.trim().isEmpty()) {
                return "id가 존재할 때는 loginType을 사용할 수 없습니다.";
            }
        }
        return null;
    }

    // LCH - 로그인 여부에 따라 로그인페이지나 메인페이지로 이동
//    @GetMapping(value = "/")
//    public String IndexBase(HttpServletRequest request, RedirectAttributes redirectAttrs, @AuthenticationPrincipal User user) throws Exception {
//        String movePage = loginService.getLoginPage(request.getParameter("w2xPath"), user);
//        redirectAttrs.addAttribute("movePage", movePage);
//        redirectAttrs.addAttribute("w2xPath", movePage);
//        return "redirect:/websquare/websquare.html";
//    }

    // ORIGINAL
//    @GetMapping(value = "/")
//    public String IndexBase(HttpServletRequest request, RedirectAttributes redirectAttrs) throws Exception {
//        String movePage = loginService.getLoginPage(request.getParameter("w2xPath"));
//        redirectAttrs.addAttribute("movePage", movePage);
//        redirectAttrs.addAttribute("w2xPath", movePage);
//        return "redirect:/websquare/websquare.html";
//    }

    /**
     * Popup Url 처리
     *
     * @date 2017.12.22
     * @author Inswave Systems
     */
    @RequestMapping(value = "/popup", method = RequestMethod.GET)
    public String IndexWebSquare(HttpServletRequest request, Model model) throws Exception {
        model.addAttribute("movePage", loginService.getLoginPage(request.getParameter("w2xPath")));
        return "websquare/popup";
    }

    /**
     * 클라이언트 IP 주소 추출
     */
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
