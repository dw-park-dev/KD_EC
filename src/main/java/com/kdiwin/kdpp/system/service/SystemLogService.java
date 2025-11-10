package com.kdiwin.kdpp.system.service;

import com.kdiwin.kdpp.system.constant.SystemLogActionType;
import com.kdiwin.kdpp.system.dto.*;
import com.kdiwin.kdpp.system.entity.SystemLogDto;

import java.util.List;
import java.util.Map;

public interface SystemLogService {
    void saveImpersonationLog(ImpersonationLogDto impersonationLogDto);

    List<ImpersonationLogDto> getImpersonationLogList(SystemLogRequest.GetImpersonationLogRequestDto getImpersonationLogRequestDto);
    Map<String, Object> getImpersonationLogCount(SystemLogRequest.GetImpersonationLogRequestDto dmaSearch);

    void saveSystemLog(SystemLogDto systemLog);

    List<SelectBoxDto> getActionTypeSearchItem();

    List<SystemActionLogDto> getSystemLogList(SystemLogRequest.GetSystemLogRequestDto getSystemLogRequestDto);
    Map<String, Object> getSystemLogListCount(SystemLogRequest.GetSystemLogRequestDto dmaSearch);

    List<AuthChangeLogDto> getAuthChangeLogList(SystemLogRequest.GetAuthChangeLogRequestDto getAuthChangeLogRequestDto);

    List<PartnerMngLogDto> getPartnerMngLogList(SystemLogRequest.GetPartnerMngLogListRequestDto getPartnerMngLogListRequestDto);
    Map<String, Object> getPartnerMngLogListCount(SystemLogRequest.GetPartnerMngLogListRequestDto getPartnerMngLogListRequestDto);

    List<PersonalInfoDelLogDto> getPersonalInfoDelLogList(SystemLogRequest.GetPersonalInfoDelLogListRequestDto getPersonalInfoDelLogListRequestDto);
    Map<String, Object> getPersonalInfoDelLogListCount(SystemLogRequest.GetPersonalInfoDelLogListRequestDto getPersonalInfoDelLogListRequestDto);
}
