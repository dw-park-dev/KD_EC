package com.kdiwin.kdpp.system.service.impl;

import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.system.dto.PartnerAccountDto;
import com.kdiwin.kdpp.system.dto.PartnerAccountRequest.PartnerAccountListRequestDto;
import com.kdiwin.kdpp.system.dto.PartnerMngLogDto;
import com.kdiwin.kdpp.system.mapper.PartnerAccountMapper;
import com.kdiwin.kdpp.system.mapper.SystemLogMapper;
import com.kdiwin.kdpp.system.service.PartnerAccountService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class PartnerAccountServiceImpl implements PartnerAccountService {

    private final PartnerAccountMapper partnerAccountMapper;
    private final SystemLogMapper systemLogMapper;

    @Override
    public List<PartnerAccountDto> getPartnerAccountList(PartnerAccountListRequestDto partnerAccountListRequestDto) {
        log.debug("partnerAccountListRequestDto =" + partnerAccountListRequestDto);
        return partnerAccountMapper.selectPartnerAccountList(partnerAccountListRequestDto);
    }

    @Override
    public Map savePartnerAccountList(List<PartnerAccountDto> partnerAccountList, User user) {
        // 로그 데이터 준비
        PartnerMngLogDto logDto = new PartnerMngLogDto();
        logDto.setUpdatedById(user.getUsername());


        int iCnt = 0;
        int uCnt = 0;
        int dCnt = 0;
        for (PartnerAccountDto partnerAccountDto : partnerAccountList) {
            String rowStatus = partnerAccountDto.getRowStatus();
            if (rowStatus.equals("C")) {
                logDto.setActionType("PTNR_BOSS_ACCOUNT_ADD");
                logDto.setMemberId(partnerAccountDto.getMemberId());
                iCnt += partnerAccountMapper.insertPartnerAccount(partnerAccountDto);
                systemLogMapper.insertPartnerMngLog(logDto);

            } else if (rowStatus.equals("U")) {
                logDto.setActionType("PTNR_BOSS_ACCOUNT_MOD");
                logDto.setMemberId(partnerAccountDto.getMemberId());
                dCnt += partnerAccountMapper.updatePartnerAccount(partnerAccountDto);
                systemLogMapper.insertPartnerMngLog(logDto);
            } else if (rowStatus.equals("D")) {
//                dCnt += partnerAccountMapper.deletePartnerAccount(partnerAccountDto);
            }
        }
        Map result = new HashMap();
        result.put("STATUS", "S");
        result.put("ICNT", String.valueOf(iCnt));
        result.put("UCNT", String.valueOf(uCnt));
        result.put("DCNT", String.valueOf(dCnt));
        return result;
    }
}
