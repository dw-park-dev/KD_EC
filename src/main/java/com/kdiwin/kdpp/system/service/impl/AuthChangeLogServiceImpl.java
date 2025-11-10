package com.kdiwin.kdpp.system.service.impl;

import com.kdiwin.kdpp.system.dto.AuthChangeLogDto;
import com.kdiwin.kdpp.system.mapper.AuthChangeLogMapper;
import com.kdiwin.kdpp.system.service.AuthChangeLogService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthChangeLogServiceImpl implements AuthChangeLogService {
    private final AuthChangeLogMapper authChangeLogMapper;

    @Override
    public void saveAuthChangeLog(String memberId, String changerId, String oldAuths, String newAuths) {
        AuthChangeLogDto authChangeLogDto = new AuthChangeLogDto();
        authChangeLogDto.setMemberId(memberId);
        authChangeLogDto.setChangerId(changerId);
        authChangeLogDto.setOldAuths(oldAuths);
        authChangeLogDto.setNewAuths(newAuths);

        authChangeLogMapper.insertAuthChangeLog(authChangeLogDto);
    }
}
