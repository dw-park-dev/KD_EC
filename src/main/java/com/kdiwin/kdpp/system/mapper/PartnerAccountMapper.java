package com.kdiwin.kdpp.system.mapper;

import com.kdiwin.kdpp.system.annotation.SystemLog;
import com.kdiwin.kdpp.system.constant.SystemLogActionType;
import com.kdiwin.kdpp.system.dto.PartnerAccountDto;
import com.kdiwin.kdpp.system.dto.PartnerAccountRequest.PartnerAccountListRequestDto;
import org.apache.ibatis.annotations.Mapper;
import java.util.List;

@Mapper
public interface PartnerAccountMapper {

    List<PartnerAccountDto> selectPartnerAccountList(PartnerAccountListRequestDto partnerAccountListRequestDto);

    int insertPartnerAccount(PartnerAccountDto partnerAccountDto);

    int updatePartnerAccount(PartnerAccountDto partnerAccountDto);

    int deletePartnerAccount(PartnerAccountDto partnerAccountDto);
}
