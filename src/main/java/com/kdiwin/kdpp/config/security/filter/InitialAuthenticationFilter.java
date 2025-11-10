package com.kdiwin.kdpp.config.security.filter;

import com.kdiwin.kdpp.config.security.authentication.OtpAuthentication;
import com.kdiwin.kdpp.config.security.authentication.UsernamePasswordAuthentication;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Enumeration;
import java.util.List;


public class InitialAuthenticationFilter extends OncePerRequestFilter {
//
    private AuthenticationManager manager;

    private String signingKey;

    public InitialAuthenticationFilter(AuthenticationManager authenticationManager, String signingKey) {
        this.manager = authenticationManager;
        this.signingKey = signingKey;
    }


    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        Enumeration<String> headerNames = request.getHeaderNames();

        while (headerNames.hasMoreElements()) {
            String headerName = headerNames.nextElement();
            String headerValue = request.getHeader(headerName);
            System.out.println("Header Name: " + headerName + ", Header Value : " + headerValue);
        }

        String username = request.getHeader("username");
        String password = request.getHeader("password");
        String code = request.getHeader("code");

        if (code == null) {
            Authentication a = new UsernamePasswordAuthentication(username, password);
            a = manager.authenticate(a);
            System.out.println("Authentication a =" + a);


            GrantedAuthority g = new SimpleGrantedAuthority("user");
            var auth = new UsernamePasswordAuthentication(username, null, List.of(g));
            SecurityContextHolder.getContext().setAuthentication(auth);

            filterChain.doFilter(request, response);	// 임시코드
            
        } else {
            Authentication a = new OtpAuthentication(username, code);
            manager.authenticate(a);

//            SecretKey key = Keys.hmacShaKeyFor(signingKey.getBytes(StandardCharsets.UTF_8));
//            String jwt = Jwts.builder()
//                    .setClaims(Map.of("username", username))
//                    .signWith(key)
//                    .compact();
//            response.setHeader("Authorization", jwt);
        }

    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return !request.getServletPath().equals("/login");      // /login 경로에만 이 필터를 적용
    }
}
