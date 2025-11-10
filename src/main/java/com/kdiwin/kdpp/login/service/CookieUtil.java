package com.kdiwin.kdpp.login.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;
import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletResponse;

@Component
public class CookieUtil {
    private static final String JWT_COOKIE_NAME = "kdecjwt";
    private static final String DEFAULT_PATH = "/";
    private static int DEFAULT_MAX_AGE;  // static이지만 final이 아님

    @Value("${jwt.tokenValidityInSeconds}")
    private long tokenValidityInSeconds;  // non-static 필드

    @PostConstruct
    public void init() {
        DEFAULT_MAX_AGE = (int) tokenValidityInSeconds;  // static 필드 초기화
    }

    public static void addTokenCookie(HttpServletResponse response, String token) {
        Cookie cookie = new Cookie(JWT_COOKIE_NAME, token);
        cookie.setPath(DEFAULT_PATH);
        cookie.setHttpOnly(true);
        // cookie.setSecure(true); // HTTPS 사용 시 활성화
        cookie.setMaxAge(DEFAULT_MAX_AGE);
        response.addCookie(cookie);
    }

    public static void removeTokenCookie(HttpServletResponse response) {
        Cookie cookie = new Cookie(JWT_COOKIE_NAME, null);
        cookie.setPath(DEFAULT_PATH);
        cookie.setHttpOnly(true);
        cookie.setMaxAge(0);
        response.addCookie(cookie);
    }

}
