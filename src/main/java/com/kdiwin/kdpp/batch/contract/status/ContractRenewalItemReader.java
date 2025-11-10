package com.kdiwin.kdpp.batch.contract.status;

import com.kdiwin.kdpp.batch.contract.status.dto.ContMstDto;
import com.kdiwin.kdpp.batch.contract.status.service.ContractStatusService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemReader;
import org.springframework.stereotype.Component;
import org.springframework.util.ObjectUtils;

import java.util.Iterator;

@Component
@RequiredArgsConstructor
@Slf4j
public class ContractRenewalItemReader implements ItemReader<ContMstDto> {

    private final ContractStatusService contractStatusService;
    private Iterator<ContMstDto> iterator;
    private boolean initialized = false;

    @Override
    public ContMstDto read() throws Exception {
        if (!initialized) {
            log.info("자동연장 처리 대상 데이터 조회 시작");
            // 자동연장 처리 대상 조회 (CONT_STS = 'D', AUTO_RENEW_YN = 'Y', 만료일이 어제인 건)
            iterator = contractStatusService.selectRenewalTargetList().iterator();
            initialized = true;
            log.info("자동연장 처리 대상 데이터 조회 완료");
        }

        if (ObjectUtils.isEmpty(iterator)) {
            return null;
        }

        return iterator.hasNext() ? iterator.next() : null;
    }
}