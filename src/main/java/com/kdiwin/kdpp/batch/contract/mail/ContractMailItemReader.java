package com.kdiwin.kdpp.batch.contract.mail;

import com.kdiwin.kdpp.batch.contract.mail.dto.ContractMailDto;
import com.kdiwin.kdpp.batch.contract.mail.service.ContractMailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemReader;
import org.springframework.stereotype.Component;
import org.springframework.util.ObjectUtils;

import java.util.Iterator;

@Component
@RequiredArgsConstructor
@Slf4j
public class ContractMailItemReader implements ItemReader<ContractMailDto> {

    private final ContractMailService contractMailService;
    private Iterator<ContractMailDto> iterator;
    private boolean initialized = false;

    @Override
    public ContractMailDto read() throws Exception {
        if (!initialized) {
            // 첫 실행시 메일 데이터 초기화 및 생성
            log.info("계약 만료 알림 메일 데이터 초기화 시작");
            contractMailService.initializeContractMailData();
            log.info("계약 만료 알림 메일 데이터 초기화 완료");

            // 메일 발송 대상 조회
            iterator = contractMailService.selectAllMailList().iterator();
            initialized = true;
        }

        if (ObjectUtils.isEmpty(iterator)) {
            return null;
        }

        return iterator.hasNext() ? iterator.next() : null;
    }
}