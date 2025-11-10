package com.kdiwin.kdpp.batch.contract.status.service.impl;

import com.kdiwin.kdpp.batch.contract.status.dto.ContCodeDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContMstDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContRenewalDataDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContractStatusHistoryDto;
import com.kdiwin.kdpp.batch.contract.status.mapper.ContractStatusMapper;
import com.kdiwin.kdpp.batch.contract.status.service.ContractStatusService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class ContractStatusServiceImpl implements ContractStatusService {

    private final ContractStatusMapper contractStatusMapper;

    /**
     * 계약완료 처리 대상 조회
     * CONT_STS = 'C'인 계약 목록을 반환
     */
    @Override
    @Transactional(readOnly = true)
    public List<ContMstDto> selectCompletionTargetList() {
        return contractStatusMapper.selectCompletionTargetList();
    }

    /**
     * 계약 코드 조회
     * T_COM_COMCODE 테이블에서 계약 종류에 따른 코드 정보 조회
     */
    @Override
    @Transactional(readOnly = true)
    public ContCodeDto selectContractCode(String contKind) {
        return contractStatusMapper.selectContractCode(contKind);
    }

    /**
     * 계약 상태를 완료로 변경
     * CONT_STS를 'C'에서 'D'로 업데이트
     */
    @Override
    @Transactional
    public void updateContractStatusToComplete(String contMsgNo) {
        int updatedRows = contractStatusMapper.updateContractStatusToComplete(contMsgNo);

        if (updatedRows == 0) {
            log.warn("계약 상태 업데이트 실패 - 대상 없음. contMsgno: {}", contMsgNo);
        } else {
            log.debug("계약 상태 업데이트 성공 - contMsgno: {}", contMsgNo);
        }
    }

    @Override
    @Transactional
    public void insertContractStatusHistory(ContractStatusHistoryDto history) {
        contractStatusMapper.insertContractStatusHistory(history);
    }

    /**
     * 자동연장 처리 대상 조회
     * CONT_STS = 'D', AUTO_RENEW_YN = 'Y', CONT_TO_DAY = 어제 날짜인 계약 목록 반환
     */
    @Override
    @Transactional(readOnly = true)
    public List<ContMstDto> selectRenewalTargetList() {
        return contractStatusMapper.selectRenewalTargetList();
    }

    /**
     * 계약 연장 이력 개수 조회
     * T_CONT_CONTEXTENT 테이블에서 해당 계약의 이력 개수 조회
     */
    @Override
    @Transactional(readOnly = true)
    public String calculateNextPsnr(String contMsgNo) {
        int count = contractStatusMapper.countContractExtension(contMsgNo);

        if (count == 0) {
            return "00001";
        } else {
            return contractStatusMapper.selectNextPsnr(contMsgNo);
        }
    }

    /**
     * 계약 연장 이력 생성
     * T_CONT_CONTEXTENT 테이블에 연장 이력 INSERT
     */
    @Override
    public void insertContractExtension(ContRenewalDataDto renewalData) {
        int insertedRows = contractStatusMapper.insertContractExtension(renewalData);

        if (insertedRows == 0) {
            throw new RuntimeException("계약 연장 이력 생성 실패 - contMsgno: " + renewalData.getContMsgNo());
        } else {
            log.debug("계약 연장 이력 생성 성공 - contMsgno: {}, psnr: {}",
                    renewalData.getContMsgNo(), renewalData.getPsnr());
        }
    }

    /**
     * 계약 기간 업데이트
     * T_CONT_CONTMST 테이블의 CONT_FROM_DAY, CONT_TO_DAY 업데이트
     */
    @Override
    public void updateContractPeriod(ContRenewalDataDto renewalData) {
        int updatedRows = contractStatusMapper.updateContractPeriod(renewalData);

        if (updatedRows == 0) {
            throw new RuntimeException("계약 기간 업데이트 실패 - contMsgNo: " + renewalData.getContMsgNo());
        } else {
            log.debug("계약 기간 업데이트 성공 - contMsgNo: {}, 새 기간: {} ~ {}",
                    renewalData.getContMsgNo(), renewalData.getNewFromDay(), renewalData.getNewToDay());
        }
    }
}
