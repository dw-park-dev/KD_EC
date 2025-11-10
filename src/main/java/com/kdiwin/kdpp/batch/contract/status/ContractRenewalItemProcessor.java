package com.kdiwin.kdpp.batch.contract.status;

import com.kdiwin.kdpp.batch.contract.status.dto.ContMstDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContRenewalDataDto;
import com.kdiwin.kdpp.batch.contract.status.service.ContractStatusService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemProcessor;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

@Component
@RequiredArgsConstructor
@Slf4j
public class ContractRenewalItemProcessor implements ItemProcessor<ContMstDto, ContRenewalDataDto> {

    private final ContractStatusService contractStatusService;

    @Override
    public ContRenewalDataDto process(ContMstDto item) throws Exception {
        log.debug("자동연장 처리 - 계약번호: {}, 기존 기간: {} ~ {}",
                item.getContMsgNo(), item.getContFromDay(), item.getContToDay());

        try {
            ContRenewalDataDto renewalData = new ContRenewalDataDto();
            renewalData.setContMsgNo(item.getContMsgNo());
            renewalData.setContFromDay(item.getContFromDay());
            renewalData.setContToDay(item.getContToDay());

            // PSNR 계산
            String psnr = contractStatusService.calculateNextPsnr(item.getContMsgNo());
            renewalData.setPsnr(psnr);

            // 일수 차이 계산
            LocalDate fromDate = LocalDate.parse(item.getContFromDay(), DateTimeFormatter.ofPattern("yyyyMMdd"));
            LocalDate toDate = LocalDate.parse(item.getContToDay(), DateTimeFormatter.ofPattern("yyyyMMdd"));
            long diffCnt = ChronoUnit.DAYS.between(fromDate, toDate);
            renewalData.setDiffCnt(diffCnt);

            // 새로운 계약 기간 계산
            LocalDate today = LocalDate.now();
            String newFromDay = today.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
            String newToDay = today.plusDays(diffCnt).format(DateTimeFormatter.ofPattern("yyyyMMdd"));

            renewalData.setNewFromDay(newFromDay);
            renewalData.setNewToDay(newToDay);

            log.debug("자동연장 처리 데이터 생성 완료 - 계약번호: {}, 새 기간: {} ~ {}",
                    item.getContMsgNo(), newFromDay, newToDay);

            return renewalData;

        } catch (Exception e) {
            log.error("자동연장 처리 중 오류 발생 - 계약번호: {}, 오류: {}", item.getContMsgNo(), e.getMessage(), e);
            throw e;
        }
    }
}