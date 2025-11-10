package com.kdiwin.kdpp.system.service.impl;

import com.kdiwin.kdpp.system.constant.SystemLogActionType;
import com.kdiwin.kdpp.system.dto.*;
import com.kdiwin.kdpp.system.entity.SystemLogDto;
import com.kdiwin.kdpp.system.mapper.SystemLogMapper;
import com.kdiwin.kdpp.system.repository.SystemLogRepository;
import com.kdiwin.kdpp.system.service.SystemLogService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class SystemLogServiceImpl implements SystemLogService {
    private final SystemLogMapper systemLogMapper;
    private final SystemLogRepository systemLogRepository;


    @Override
    public void saveImpersonationLog(ImpersonationLogDto impersonationLogDto) {
        systemLogMapper.insertImpersonationLog(impersonationLogDto);
    }

    @Override
    public List<ImpersonationLogDto> getImpersonationLogList(SystemLogRequest.GetImpersonationLogRequestDto getImpersonationLogRequestDto) {
        return systemLogMapper.selectImpersonationLogList(getImpersonationLogRequestDto);
    }

    @Override
    public Map<String, Object> getImpersonationLogCount(SystemLogRequest.GetImpersonationLogRequestDto getImpersonationLogRequestDto) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", systemLogMapper.selectImpersonationLogCount(getImpersonationLogRequestDto));
        return map;
    }

    @Override
    public List<SystemActionLogDto> getSystemLogList(SystemLogRequest.GetSystemLogRequestDto getSystemLogRequestDto) {
        return systemLogMapper.selectSystemLogList(getSystemLogRequestDto);
    }

    @Override
    public Map<String, Object> getSystemLogListCount(SystemLogRequest.GetSystemLogRequestDto getSystemLogRequestDto) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", systemLogMapper.selectSystemLogListCount(getSystemLogRequestDto));
        return map;
    }

    @Override
    public List<AuthChangeLogDto> getAuthChangeLogList(SystemLogRequest.GetAuthChangeLogRequestDto getAuthChangeLogRequestDto) {
        return systemLogMapper.selectAuthChangeLogList(getAuthChangeLogRequestDto);
    }

    @Override
    public List<PartnerMngLogDto> getPartnerMngLogList(SystemLogRequest.GetPartnerMngLogListRequestDto getPartnerMngLogListRequestDto) {
        return systemLogMapper.selectPartnerMngLogList(getPartnerMngLogListRequestDto);
    }

    @Override
    public Map<String, Object> getPartnerMngLogListCount(SystemLogRequest.GetPartnerMngLogListRequestDto getPartnerMngLogListRequestDto) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", systemLogMapper.selectPartnerMngLogListCount(getPartnerMngLogListRequestDto));
        return map;
    }

    @Override
    public List<PersonalInfoDelLogDto> getPersonalInfoDelLogList(SystemLogRequest.GetPersonalInfoDelLogListRequestDto getPersonalInfoDelLogListRequestDto) {
        return systemLogMapper.selectPersonalInfoDelLogList(getPersonalInfoDelLogListRequestDto);
    }

    @Override
    public Map<String, Object> getPersonalInfoDelLogListCount(SystemLogRequest.GetPersonalInfoDelLogListRequestDto getPersonalInfoDelLogListRequestDto) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", systemLogMapper.selectPersonalInfoDelLogListCount(getPersonalInfoDelLogListRequestDto));
        return map;
    }

    // ---------------- JPA 사용 ------------------

    @Override
    @Async("systemLogTaskExecutor")
    public void saveSystemLog(SystemLogDto systemLog) {
        systemLogRepository.save(systemLog);
    }

    @Override
    public List<SelectBoxDto> getActionTypeSearchItem() {
        return Arrays.stream(SystemLogActionType.values())
                .filter(type -> !type.equals(SystemLogActionType.NONAME))
                .map(type -> {
                    SelectBoxDto dto = new SelectBoxDto();
                    dto.setCode(type.name());
                    dto.setName(type.getDescription());
                    return dto;
                })
                .collect(Collectors.toList());

    }


}
