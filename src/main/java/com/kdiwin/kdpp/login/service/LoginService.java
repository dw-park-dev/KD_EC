package com.kdiwin.kdpp.login.service;

import com.kdiwin.kdpp.login.dto.LoginResponse;
import com.kdiwin.kdpp.login.dto.User;

import javax.servlet.http.HttpServletRequest;

public interface LoginService {

    // 로그인 페이지 Url을 반환한다.
    public abstract String getLoginPage(String w2xPath);

    LoginResponse authenticate(String username, String password, HttpServletRequest httpServletRequest);

    void mngAccountValid(HttpServletRequest httpServletRequest, User user);

    boolean isVpn(String ip);

    /**
     * 자동 로그인 처리
     * @param loginId partnerCd 또는 employee id
     * @param loginType "PARTNER" 또는 "EMPLOYEE"
     * @param httpServletRequest HTTP 요청
     * @return LoginResponse
     */
    LoginResponse autoAuthenticate(String loginId, String loginType, HttpServletRequest httpServletRequest);

    boolean verifyUserIdAndPhoneNo(String userId, String phoneNo);

    int updatePasswordWithOTP(String userId, String deviceId, String otpCode, String encodedPassword);

    boolean isPasswordInitialized(String username);
}
