package com.kdiwin.kdpp.batch.contract.status.mapper;

import com.kdiwin.kdpp.batch.contract.status.dto.ContCodeDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContMstDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContRenewalDataDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContractStatusHistoryDto;
import org.apache.ibatis.annotations.Mapper;
import org.springframework.data.repository.query.Param;

import java.util.List;

@Mapper
public interface ContractStatusMapper {

    /**
     * 전자계약 상태 변경 Batch
     */

    // 계약완료 처리 대상 조회
    List<ContMstDto> selectCompletionTargetList();
    // 계약 코드 조회
    ContCodeDto selectContractCode(@Param("contKind") String contKind);
    // 계약 상태를 완료로 변경
    int updateContractStatusToComplete(@Param("contMsgNo") String contMsgNo);

    // 계약 상태 변경 이력 저장
    void insertContractStatusHistory(ContractStatusHistoryDto history);

    // 자동연장 처리 대상 조회
    List<ContMstDto> selectRenewalTargetList();
    // 계약 연장 이력 개수 조회
    int countContractExtension(@Param("contMsgNo") String contMsgNo);
    // 다음 PSNR 조회
    String selectNextPsnr(@Param("contMsgNo") String contMsgNo);
    // 계약 연장 이력 생성
    int insertContractExtension(ContRenewalDataDto renewalData);
    // 계약 기간 업데이트
    int updateContractPeriod(ContRenewalDataDto renewalData);
}
