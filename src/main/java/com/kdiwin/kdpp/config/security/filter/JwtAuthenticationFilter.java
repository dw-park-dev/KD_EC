package com.kdiwin.kdpp.config.security.filter;

import com.kdiwin.kdpp.config.security.TokenProvider;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.login.service.CookieUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.slf4j.MDC;
import org.springframework.data.util.Pair;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.util.ObjectUtils;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Arrays;
import java.util.Date;

@Slf4j
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    public static final String AUTHORIZATION = "Authorization";
    public static final String BEARER_PREFIX = "Bearer ";

    private final TokenProvider tokenProvider;
    private final AuthenticationManager manager;


    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {

        String requestURI = request.getRequestURI();

        String jwt = resolveToken(request);

        log.debug("doFilterInternal jwt =" + jwt);
        log.debug("doFilterInternal requestURI =" + requestURI);

        if (StringUtils.hasLength(jwt)) {
            TokenProvider.TokenStatus tokenStatus = tokenProvider.validateToken(jwt);
            if (tokenStatus == TokenProvider.TokenStatus.OK) {

                /* 남은 시간이 전체 유효 시간의 30% 이하일 경우 새 토큰 발급 */
                long remainingTime = tokenProvider.getRemainingTime(jwt);
                long totalValidTime = tokenProvider.getValidTime();
                if (remainingTime <= (totalValidTime * 0.3)) {
                    log.debug("Acces Token 재발급!!!");
                    Authentication authentication = tokenProvider.getAuthentication(jwt);
                    Pair<String, Date> tokenInfo = tokenProvider.createTokenAndValidity(authentication, null);
                    String newToken = tokenInfo.getFirst();
                    // 새로운 토큰을 쿠키에 설정
                    CookieUtil.addTokenCookie(response, newToken);
                }

                if (SecurityContextHolder.getContext().getAuthentication() == null) {
                    /* Authentication이 Null인 경우 인증 정보 저장
                       - 이미 인증된 사용자의 경우 Authentication 객체가 존재합니다
                       - null 체크를 통해 이미 인증된 사용자는 다시 인증 과정을 거치지 않도록 합니다
                     */
                    Authentication authentication = tokenProvider.getAuthentication(jwt);
                    SecurityContextHolder.getContext().setAuthentication(authentication);
                    User user = (User) (authentication.getPrincipal());
                    log.debug("필터에서 꺼낸 User = " + user.toString() );
                    log.debug("토큰에서 꺼낸 User authoritiesStr = " + user.getAuthoritiesStr());
                    log.debug("토큰에서 꺼낸 User authorities = " + user.getAuthorities());
//                    log.debug(
//                            "!!!!Security Context에 '{}' 인증 정보를 저장했습니다, uri: {}",
//                            user.getUsername() + ", " + user.getPartnerNm() + ", " + user.getMemberNm() + ", " + user.getPartnerCd(),
//                            requestURI);
                }
            } else {
                log.debug("토큰 상태 {} {uri: {}}", tokenStatus.getMessage(), requestURI);
                //          throw new BadCredentialsException("잘못된 JWT 토큰입니다.");

                // 쿠키에서 토큰 삭제
                CookieUtil.removeTokenCookie(response);

                if (requestURI.indexOf("/api/") >= 0) {
//                    response.sendError(HttpServletResponse.SC_UNAUTHORIZED, tokenStatus.getMessage());
                    response.setContentType("application/json");
                    response.setCharacterEncoding("UTF-8");
                    response.getWriter().write("{\"rsMsg\":{\"statusCode\":\"E\", \"errorCode\" : \"E0001\", \"message\":\"Session이 종료 되었습니다.\\n\",\"status\":\"Error\"}}");
                } else {

                    response.sendError(HttpServletResponse.SC_UNAUTHORIZED, tokenStatus.getMessage());
                }

                return;
            }
        } 
        else {
            if (requestURI.indexOf("/api/") >= 0) {
//                    response.sendError(HttpServletResponse.SC_UNAUTHORIZED, tokenStatus.getMessage());
                response.setContentType("application/json");
                response.setCharacterEncoding("UTF-8");
                response.getWriter().write("{\"rsMsg\":{\"statusCode\":\"E\", \"errorCode\" : \"E0001\", \"message\":\"Session이 종료 되었습니다.\\n\",\"status\":\"Error\"}}");
                
                return;
            } 
//        else {
//
//                response.sendError(HttpServletResponse.SC_UNAUTHORIZED, "JWT 토큰이 필요합니다.");
//            }
//            
            
        }

//        try {
//            Authentication authentication = tokenProvider.getAuthentication(jwt);
//            User user = (User) (authentication.getPrincipal());
//            MDC.put("user", ObjectUtils.isEmpty(user.getMemberNm()) ? "SYSTEM" : user.getMemberNm());
//            filterChain.doFilter(request, response);
//        } finally {
//            MDC.clear(); // finally 블록에서 clear 보장
//        }

        filterChain.doFilter(request, response);
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String path = request.getServletPath();
        log.debug("shouldNotFilter path=" + path);
        return !(path.startsWith("/api/") || "/".equals(path) || path.startsWith("/websquare/*"));
    }

    private String resolveToken(HttpServletRequest request) {
        String bearerToken = request.getHeader(AUTHORIZATION);
        if (StringUtils.hasText(bearerToken) && bearerToken.startsWith(BEARER_PREFIX)) {
            return bearerToken.substring(BEARER_PREFIX.length());
        } else if (request.getCookies() != null) {
            return Arrays.stream(request.getCookies())
                    .filter(cookie -> cookie.getName().equals("kdecjwt"))
                    .findFirst()
                    .map(Cookie::getValue)
                    .orElse("");
        } else {
            return "";
        }
    }
}
