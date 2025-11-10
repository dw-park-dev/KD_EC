package com.kdiwin.kdpp.config;

import com.kdiwin.kdpp.config.security.provider.ImpersonationAuthenticationProvider;
import com.kdiwin.kdpp.config.security.JwtSecurityConfig;
import com.kdiwin.kdpp.config.security.TokenProvider;
import com.kdiwin.kdpp.config.security.provider.OtpAuthenticationProvider;
import com.kdiwin.kdpp.config.security.provider.RestoreAuthenticationProvider;
import com.kdiwin.kdpp.config.security.provider.UsernamePasswordAuthenticationProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.firewall.DefaultHttpFirewall;
import org.springframework.security.web.firewall.HttpFirewall;

import javax.annotation.PostConstruct;
import java.util.List;

import static org.springframework.security.config.Customizer.withDefaults;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {
    private final TokenProvider tokenProvider;

    private final UserDetailsService userDetailsService;
    private final PasswordEncoder passwordEncoder;

    private final UsernamePasswordAuthenticationProvider usernamePasswordAuthenticationProvider;
    private final ImpersonationAuthenticationProvider impersonationAuthenticationProvider;
    private final RestoreAuthenticationProvider restoreAuthenticationProvider;


    private final OtpAuthenticationProvider otpAuthenticationProvider;

    @Value("${security.filter.url-exclusion-list}")
    private List<String> urlExclusionList;

    // 비동기 실행 시 새로운 스레드에서 실행되기 때문에 SecurityContext가 전파 되게 설정
    @PostConstruct
    public void init() {
        SecurityContextHolder.setStrategyName(SecurityContextHolder.MODE_INHERITABLETHREADLOCAL);
    }



    @Autowired
    public void configure(AuthenticationManagerBuilder auth) throws Exception {
        auth.authenticationProvider(usernamePasswordAuthenticationProvider)
                .authenticationProvider(otpAuthenticationProvider)
                .authenticationProvider(impersonationAuthenticationProvider)
                .authenticationProvider(restoreAuthenticationProvider);
        //
//                .userDetailsService(userDetailsService)
//                .passwordEncoder(passwordEncoder);;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity httpSecurity) throws Exception {
        return httpSecurity
                .headers().frameOptions().sameOrigin()
                .and()
                .csrf().disable()
                    .cors(withDefaults())
                .sessionManagement().sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                .and()
//                .formLogin().disable()
                .httpBasic().disable()
                .exceptionHandling()
//                .authenticationEntryPoint(jwtAuthenticationEntryPoint)
//                .accessDeniedHandler(jwtAccessDeniedHandler)
                .and()
                .authorizeHttpRequests(authorize -> authorize
                        .anyRequest().permitAll()
                )
                .apply(new JwtSecurityConfig(tokenProvider))
                .and()
                .build();
    }


    // ---------
    @Bean
    public HttpFirewall defaultHttpFirewall() {
        return new DefaultHttpFirewall();
    }


}
