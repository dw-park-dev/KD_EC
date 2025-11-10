package com.kdiwin.kdpp.batch.contract.status.service;

import com.kdiwin.kdpp.batch.contract.status.dto.ContCodeDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContMstDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContRenewalDataDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContractStatusHistoryDto;

import java.util.List;

public interface ContractStatusService {

    // 전자계약상태변경 Batch
    List<ContMstDto> selectCompletionTargetList();
    ContCodeDto selectContractCode(String contKind);
    void updateContractStatusToComplete(String contMsgNo);
    // 계약 상태 변경 이력 저장
    void insertContractStatusHistory(ContractStatusHistoryDto history);

    List<ContMstDto> selectRenewalTargetList();
    String calculateNextPsnr(String contMsgNo);
    void insertContractExtension(ContRenewalDataDto renewalData);
    void updateContractPeriod(ContRenewalDataDto renewalData);
}
