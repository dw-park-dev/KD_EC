package com.kdiwin.kdpp.config.security;

import com.kdiwin.kdpp.config.security.filter.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.web.context.SecurityContextPersistenceFilter;

@RequiredArgsConstructor
public class JwtSecurityConfig extends AbstractHttpConfigurer<JwtSecurityConfig, HttpSecurity> {
    private final TokenProvider tokenProvider;
//    private final List<String> urlExclusionList;

//    public JwtSecurityConfig(String signingKey) {
//        this.signingKey = signingKey;
//    }


    @Override
    public void configure(HttpSecurity builder) throws Exception {
        AuthenticationManager authenticationManager = builder.getSharedObject(AuthenticationManager.class);

//        builder.addFilterBefore(new InitialAuthenticationFilter(authenticationManager, signingKey), ChannelProcessingFilter.class)
//                .addFilterAfter(new JwtAuthenticationFilter(authenticationManager, signingKey), InitialAuthenticationFilter.class );

        // 맞춤형 JwtAuthenticationFilter 구성
        JwtAuthenticationFilter jwtAuthFilter = new JwtAuthenticationFilter(tokenProvider, builder.getSharedObject(AuthenticationManager.class));
        // order는 `SecurityContextPersistenceFilter`의 order보다 뒤, 즉 값이 더 커야 합니다.
//        jwtAuthFilter.setOrder(FilterSecurityInterceptor.ORDER + 1);

        builder.addFilterAfter(jwtAuthFilter, SecurityContextPersistenceFilter.class);

    }

}
