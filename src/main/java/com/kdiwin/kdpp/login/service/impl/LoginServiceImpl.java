package com.kdiwin.kdpp.login.service.impl;

import com.kdiwin.kdpp.common.service.CommonService;
import com.kdiwin.kdpp.config.security.TokenProvider;
import com.kdiwin.kdpp.domain.dto.ContPartnerDto;
import com.kdiwin.kdpp.domain.dto.EmployeeDto;
import com.kdiwin.kdpp.login.dto.LoginResponse;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.login.mapper.UserMapper;
import com.kdiwin.kdpp.login.service.LoginService;
import com.kdiwin.kdpp.util.PageURIUtil;
import com.kdiwin.kdpp.util.UserInfo;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.util.Pair;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import javax.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.util.Date;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class LoginServiceImpl implements LoginService {

    @Value("${mngaccountvalid}")
    private boolean mngAccountValid;
    private final TokenProvider tokenProvider;
    private final AuthenticationManagerBuilder authenticationManagerBuilder;
    private final UserMapper userMapper;
    private final CommonService commonService;
    private final PasswordEncoder passwordEncoder;

    @Override
    public String getLoginPage(String w2xPath) {
        String movePage = w2xPath;

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        // 로그인 되어 있지 않을 경우 login 화면으로 이동.
        if (auth == null || !(auth.getPrincipal() instanceof User) || !auth.isAuthenticated()) {
            movePage = PageURIUtil.getLoginPage();
        } else {
            if (movePage == null) {
                // DB 설정조회 초기 page 구성
                User userInfo = (User) auth.getPrincipal();
//                movePage = PageURIUtil.getIndexPageURI(userInfo.getMainLayoutCd());
                movePage = PageURIUtil.getIndexPageURI("T");    // T 한 가지만 사용

                // DB에 값이 저장되어 있지 않은 경우 기본 index화면으로 이동
                if (movePage == null) {
                    movePage = PageURIUtil.getIndexPageURI();
                }
            }
        }
        return movePage;
    }

    @Override
    public LoginResponse authenticate(String username, String password, HttpServletRequest httpServletRequest) {
        UsernamePasswordAuthenticationToken authenticationToken =
                new UsernamePasswordAuthenticationToken(username, password);

        // username에서 loginType 추출
        String loginType = extractLoginType(username);

        log.debug("LoginResponse authenticate : username = {}, password = {}, loginType = {}", username, password);

        Authentication authentication =
                authenticationManagerBuilder.getObject().authenticate(authenticationToken);

        User user = (User) authentication.getPrincipal();

        // 협력사인 경우 loginType 설정
        if (loginType != null) {
            user.setLoginType(loginType);
            log.info("협력사 사용자 loginType 설정 - username: {}", username);
        }

//        mngAccountValid(httpServletRequest, user); 내부망 여부 확인

        SecurityContextHolder.getContext().setAuthentication(authentication);

        Pair<String, Date> tokenAndValidity = tokenProvider.createTokenAndValidity(authentication, null);

//        // 발급받은 RefreshToken 은 DB 에 저장 --> RefreshToken은 사용 안함
//        jwtRepository.saveRefreshToken(RefreshToken, userIdx);

        return LoginResponse.builder()
                .accessToken(tokenAndValidity.getFirst())
//                .refreshToken(tokenProvider.createRefreshToken(authentication))       // 리프레쉬 토큰은 사용하지 않음
                .expiresIn(tokenAndValidity.getSecond().getTime())
                .partnerCd(user.getPartnerCd())
                .partnerNm(user.getPartnerNm())
                .memberId(user.getUsername())
                .memberNm(user.getMemberNm())
                .deptCd(user.getDeptCd())
                .deptNm(user.getDeptNm())
                .loginType(user.getLoginType()) // 설정된 loginType 반영
                .build();
    }

    /**
     * username에서 loginType 추출
     * 협력사: 0000100001_SD -> SD 추출
     * 내부직원: 10180132 -> null 반환
     */
    private String extractLoginType(String username) {
        if (username != null && username.contains("_")) {
            String[] parts = username.split("_");
            if (parts.length == 2) {
                String loginType = parts[1];
                // SD, MM, ZZ 등의 유효한 loginType인지 검증
                if (isValidLoginType(loginType)) {
                    log.info("협력사 로그인 감지 - username: {}, loginType: {}", username, loginType);
                    return loginType;
                }
            }
        }
        log.info("내부직원 로그인 감지 - username: {}", username);
        return null; // 내부직원의 경우
    }

    /**
     * 유효한 loginType인지 검증
     */
    private boolean isValidLoginType(String loginType) {
        // SD, MM, ZZ 등 허용되는 loginType 목록으로 검증
        return loginType != null &&
                (loginType.equals("SD") || loginType.equals("MM") || loginType.equals("ZZ"));
    }

    @Override
    public void mngAccountValid(HttpServletRequest httpServletRequest, User user) {
        if ("Y".equalsIgnoreCase(user.getKdEmpYn())) {
            String requestURI = httpServletRequest.getRequestURI();
            // 내부망인지 확인로직후 아니면 throw
            if (!isVpn(requestURI)) {
                throw new RuntimeException("관리자계정은 사내에서 로그인이 가능합니다.");
            }
        }
    }

    @Override
    public boolean isVpn(String ip) {
        if (mngAccountValid) {
            return ip.startsWith("172.10.");
        }
        return true;
    }

    @Override
    public LoginResponse autoAuthenticate(String loginId, String loginType, HttpServletRequest httpServletRequest) {
        log.debug("자동 로그인 처리 시작 - loginId: {}, type: {}", loginId, loginType);
        // 로그인 타입 SD, MM, ZZ 가 있으면 협력사 없다면 내부직원

        try {
            // 1. 먼저 TB_MEMBER에서 사용자 조회
            Optional<User> existingUserOpt = userMapper.findByUsername(loginId);

            if (existingUserOpt.isPresent()) {
                // 기존 사용자인 경우 바로 로그인 처리
                User existingUser = existingUserOpt.get();
                existingUser.setLoginType(loginType);
                log.debug("기존 사용자 발견: {}", loginId);
                return createLoginResponse(existingUser);
            }

            // 2. TB_MEMBER에 없는 경우, 타입에 따라 조회 및 등록
            if ("SD".equals(loginType) || "MM".equals(loginType) || "ZZ".equals(loginType)) {
                return handlePartnerAutoLogin(loginId, loginType, httpServletRequest);
            } else {
                return handleEmployeeAutoLogin(loginId, httpServletRequest);
            }

        } catch (IllegalArgumentException e) {
            throw e;
        } catch (Exception e) {
            log.error("자동 로그인 처리 중 오류", e);
            throw new RuntimeException("자동 로그인 처리 중 오류가 발생했습니다.", e);
        }
    }

    @Override
    public boolean verifyUserIdAndPhoneNo(String userId, String phoneNo) {
        // 입력값 기본 검증
        if (StringUtils.isEmpty(userId) || StringUtils.isEmpty(phoneNo)) {
            return false;
        }

        // 전화번호 형식 검증 (숫자만 허용)
        if (!phoneNo.matches("\\d+")) {
            return false;
        }

        // DB에서 사용자 정보 조회
        User user = userMapper.findByUsername(userId)
                .orElseThrow(() -> new UsernameNotFoundException("User " + userId + " not found"));

        String phone2 = user.getPhoneNo().replaceAll("-", "");
        return phoneNo.equals(phone2);

    }

    @Override
    public int updatePasswordWithOTP(String userId, String deviceId, String otpCode, String encodedPassword) {
        return userMapper.updatePasswordWithOTP(userId, deviceId, otpCode, encodedPassword);
    }

    @Override
    public boolean isPasswordInitialized(String username) {
        return userMapper.isPasswordInitialized(username);

    }

    private LoginResponse handlePartnerAutoLogin(String partnerId, String loginType, HttpServletRequest httpServletRequest) {
        // T_COM_PARTNERINFO에서 조회

        String[] partnerCdArr = partnerId.split("_");
        String partnerCd = partnerCdArr[0];

        ContPartnerDto partnerInfo = userMapper.findByPartnerCd(partnerCd, loginType);

        if (partnerInfo == null) {
            throw new IllegalArgumentException("존재하지 않는 협력사 코드입니다: " + partnerCd);
        }

        // TB_MEMBER에 신규 등록
        User newUser = createPartnerUser(partnerInfo, loginType);
        newUser.setLoginType(loginType);
        userMapper.insertMember(newUser);

        // 파트너 권한 부여 (권한 코드: 10002)
        userMapper.insertMemberAuthority(newUser.getUsername(), "10002");

        log.info("협력사 사용자 신규 등록 완료: {}", partnerCd);
        return createLoginResponse(newUser);
    }

    private LoginResponse handleEmployeeAutoLogin(String empId, HttpServletRequest httpServletRequest) {
        // T_COM_EMP에서 조회
        EmployeeDto employee = userMapper.findByEmpId(empId);

        if (employee == null) {
            throw new IllegalArgumentException("존재하지 않는 직원 ID입니다: " + empId);
        }

        // TB_MEMBER에 신규 등록
        User newUser = createEmployeeUser(employee);
        newUser.setLoginType(null);
        userMapper.insertMember(newUser);

        // 직원 권한 부여 (권한 코드: 10001)
        userMapper.insertMemberAuthority(newUser.getUsername(), "10001");

        log.info("직원 사용자 신규 등록 완료: {}", empId);
        return createLoginResponse(newUser);
    }

    private User createPartnerUser(ContPartnerDto partnerInfo, String loginType) {

        User user = new User();
        user.setUsername(partnerInfo.getPartnerId() + "_" + loginType); // ID 를 0000100001_SD 이런식으로 _MM, _ZZ 저장이 됨.
        user.setMemberNm(partnerInfo.getPartnerNm());
        user.setPartnerCd(partnerInfo.getPartnerId());
        user.setPartnerNm(partnerInfo.getPartnerNm());
        user.setPhoneNo(partnerInfo.getPartnerTel());
        user.setJoinStatusCd("10"); // 활성
        user.setKdEmpYn("N");
        user.setDelYn("N");
        user.setCreateBy("SYSTEM_AUTO");
        user.setLastUpdateBy("SYSTEM_AUTO");
        user.setLoginType(loginType);
        user.setLoginPwd("1234");

        // 대리점일때는 1234
//        String encodedPassword = generateAndEncodeDefaultPassword("1234");
//        user.setLoginPwd(encodedPassword);

        return user;
    }

    private User createEmployeeUser(EmployeeDto employee) {
        User user = new User();
        user.setUsername(employee.getId());
        user.setMemberNm(employee.getName());
        user.setPhoneNo(employee.getMobile());
        user.setDeptCd(employee.getDeptCd());
        user.setJoinStatusCd("10"); // 활성
        user.setKdEmpYn("Y"); // 직원
        user.setDelYn("N");
        user.setCreateBy("SYSTEM_AUTO");
        user.setLastUpdateBy("SYSTEM_AUTO");
        user.setLoginType(null);
        user.setLoginPwd(employee.getId());
        
        // 내부직원은 본인사번
//        String encodedPassword = generateAndEncodeDefaultPassword(employee.getId());
//        user.setLoginPwd(encodedPassword);

        return user;
    }

    /**
     * 기본 비밀번호 생성 및 암호화
     */
    private String generateAndEncodeDefaultPassword(String password) {
        return passwordEncoder.encode(password);
    }

    private LoginResponse createLoginResponse(User user) {
        // 사용자 정보로 Authentication 객체 생성
        Authentication authentication = new UsernamePasswordAuthenticationToken(
                user, null, user.getAuthorities());

        SecurityContextHolder.getContext().setAuthentication(authentication);

        // JWT 토큰 생성
        Pair<String, Date> tokenAndValidity = tokenProvider.createTokenAndValidity(authentication, null);

        return LoginResponse.builder()
                .accessToken(tokenAndValidity.getFirst())
                .expiresIn(tokenAndValidity.getSecond().getTime())
                .partnerCd(user.getPartnerCd())
                .partnerNm(user.getPartnerNm())
                .memberId(user.getUsername())
                .memberNm(user.getMemberNm())
                .deptCd(user.getDeptCd())
                .deptNm(user.getDeptNm())
                .loginType(user.getLoginType())
                .build();
    }
}
