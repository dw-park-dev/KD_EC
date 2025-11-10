package com.kdiwin.kdpp.batch.contract.mail;

import com.kdiwin.kdpp.batch.contract.mail.dto.ContractMailDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemProcessor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class ContractMailItemProcessor implements ItemProcessor<ContractMailDto, ContractMailDto> {

    @Override
    public ContractMailDto process(ContractMailDto item) throws Exception {
        log.debug("계약 만료 알림 메일 처리 - 수신자: {}, 만료일: {}", item.getEmail(), item.getContToDay());

        // 단순히 데이터를 통과시킴 (실제 메일 발송은 Writer에서 처리)
        return item;
    }
}