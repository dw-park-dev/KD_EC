package com.kdiwin.kdpp.login.service;

import com.kdiwin.kdpp.common.service.MainService;
import com.kdiwin.kdpp.domain.dto.VkburDto;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.login.mapper.UserMapper;
import lombok.RequiredArgsConstructor;
import org.apache.commons.lang3.StringUtils;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Controller;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@Controller
@RequiredArgsConstructor
public class KdUserDetailsService implements UserDetailsService {

    private final MainService mainService;
    private final UserMapper userMapper;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

        User user = userMapper.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User " + username + " not found"));

//        updateUserVkburInfo(user);

        return user;

    }

}
