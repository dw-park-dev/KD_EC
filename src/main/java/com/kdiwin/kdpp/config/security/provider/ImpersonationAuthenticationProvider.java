package com.kdiwin.kdpp.config.security.provider;

import com.kdiwin.kdpp.config.security.authentication.ImpersonationAuthenticationToken;
import com.kdiwin.kdpp.login.mapper.UserMapper;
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
public class ImpersonationAuthenticationProvider implements AuthenticationProvider {
    private final UserMapper userMapper;
    private final UserDetailsService userDetailsService;

    @Override
    public Authentication authenticate(Authentication authentication) throws AuthenticationException {

        ImpersonationAuthenticationToken impersonationToken = (ImpersonationAuthenticationToken) authentication;
        String targetUserId = impersonationToken.getPrincipal().toString();
        String actingUserId = impersonationToken.getActingUserId();

        if (!(authentication instanceof ImpersonationAuthenticationToken)) {
            return null;
        }

        // UserDetails를 통해 사용자 정보와 권한 조회
        UserDetails userDetails = userDetailsService.loadUserByUsername(targetUserId);

        // 비밀번호 검증은 하지 않음
//        if (!passwordEncoder.matches(password, userDetails.getPassword())) {
//            throw new BadCredentialsException("비밀번호가 일치하지 않습니다");
//        }

        // 인증된 토큰 반환 (권한 정보 포함)
        return new UsernamePasswordAuthenticationToken(
                userDetails,
                null,
                userDetails.getAuthorities()
        );

    }

    @Override
    public boolean supports(Class<?> authentication) {
        return ImpersonationAuthenticationToken.class.isAssignableFrom(authentication);


    }
}
