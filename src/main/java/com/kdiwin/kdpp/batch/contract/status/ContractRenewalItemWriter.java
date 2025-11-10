package com.kdiwin.kdpp.batch.contract.status;

import com.kdiwin.kdpp.batch.contract.status.dto.ContRenewalDataDto;
import com.kdiwin.kdpp.batch.contract.status.service.ContractStatusService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemWriter;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class ContractRenewalItemWriter implements ItemWriter<ContRenewalDataDto> {

    private final ContractStatusService contractStatusService;

    @Override
    public void write(List<? extends ContRenewalDataDto> items) throws Exception {
        log.info("자동연장 처리 시작 - 총 {}건", items.size());

        for (ContRenewalDataDto item : items) {
            try {
                // 1. 계약 연장 이력 생성
                contractStatusService.insertContractExtension(item);

                // 2. 계약 마스터 업데이트 (새로운 계약 기간으로)
                contractStatusService.updateContractPeriod(item);

                log.debug("자동연장 처리 성공 - 계약번호: {}, 새 기간: {} ~ {}",
                        item.getContMsgNo(), item.getNewFromDay(), item.getNewToDay());

            } catch (Exception e) {
                log.error("자동연장 처리 실패 - 계약번호: {}, 오류: {}", item.getContMsgNo(), e.getMessage(), e);
                // 개별 처리 실패시에도 다음 건은 계속 처리
            }
        }

        log.info("자동연장 처리 완료 - 총 {}건 처리", items.size());
    }
}