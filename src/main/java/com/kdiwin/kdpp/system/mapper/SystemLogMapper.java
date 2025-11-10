package com.kdiwin.kdpp.system.mapper;

import com.kdiwin.kdpp.system.dto.*;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface SystemLogMapper {
    void insertImpersonationLog(ImpersonationLogDto impersonationLogDto);

    List<ImpersonationLogDto> selectImpersonationLogList(SystemLogRequest.GetImpersonationLogRequestDto getImpersonationLogRequestDto);

    Object selectImpersonationLogCount(SystemLogRequest.GetImpersonationLogRequestDto getImpersonationLogRequestDto);

    List<SystemActionLogDto> selectSystemLogList(SystemLogRequest.GetSystemLogRequestDto getSystemLogRequestDto);

    Object selectSystemLogListCount(SystemLogRequest.GetSystemLogRequestDto getSystemLogRequestDto);

    List<AuthChangeLogDto> selectAuthChangeLogList(SystemLogRequest.GetAuthChangeLogRequestDto getAuthChangeLogRequestDto);

    void insertPartnerMngLog(PartnerMngLogDto logDto);

    List<PartnerMngLogDto> selectPartnerMngLogList(SystemLogRequest.GetPartnerMngLogListRequestDto getPartnerMngLogListRequestDto);

    Object selectPartnerMngLogListCount(SystemLogRequest.GetPartnerMngLogListRequestDto getPartnerMngLogListRequestDto);

    List<PersonalInfoDelLogDto> selectPersonalInfoDelLogList(SystemLogRequest.GetPersonalInfoDelLogListRequestDto getPersonalInfoDelLogListRequestDto);

    Object selectPersonalInfoDelLogListCount(SystemLogRequest.GetPersonalInfoDelLogListRequestDto getPersonalInfoDelLogListRequestDto);
}
