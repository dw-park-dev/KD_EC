package com.kdiwin.kdpp.login.service;

import com.kdiwin.kdpp.login.mapper.UserMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Component
@RequiredArgsConstructor
public class LoginUtil {
    private static LoginUtil instance;

    @PostConstruct
    private void initialize() {
        instance = this;
    }

    private final UserMapper userMapper;

    public static List<GrantedAuthority> getUserAuthorities(String username) {
        List<GrantedAuthority> authorities = instance.userMapper.findAuthoritiesByUsername(username)
                .stream()
                .map(SimpleGrantedAuthority::new)
                .collect(Collectors.toList());

//        // 권한이 없는 경우 기본 권한 부여
//        if (authorities.isEmpty()) {
//            authorities = Arrays.asList(new SimpleGrantedAuthority("ROLE_USER"));
//        }
        return authorities;
    }



}
