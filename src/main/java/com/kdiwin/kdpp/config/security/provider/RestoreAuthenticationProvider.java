package com.kdiwin.kdpp.config.security.provider;

import com.kdiwin.kdpp.config.security.authentication.RestoreAuthenticationToken;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@AllArgsConstructor
public class RestoreAuthenticationProvider implements AuthenticationProvider {
    private final UserDetailsService userDetailsService;

    @Override
    public Authentication authenticate(Authentication authentication) throws AuthenticationException {
        RestoreAuthenticationToken restoreToken = (RestoreAuthenticationToken) authentication;
        String originalUserId = (String) restoreToken.getPrincipal();

        // UserDetails 조회 (비밀번호 검증 없음)
        UserDetails userDetails = userDetailsService.loadUserByUsername(originalUserId);

        // 인증된 토큰 생성
        UsernamePasswordAuthenticationToken authenticatedToken =
                new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
        authenticatedToken.setDetails(restoreToken.getDetails());

        return authenticatedToken;

    }

    @Override
    public boolean supports(Class<?> authentication) {
        return RestoreAuthenticationToken.class.isAssignableFrom(authentication);

    }
}
