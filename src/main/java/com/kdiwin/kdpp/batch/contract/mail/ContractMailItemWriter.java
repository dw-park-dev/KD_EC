package com.kdiwin.kdpp.batch.contract.mail;

import com.kdiwin.kdpp.common.service.MailService;
import com.kdiwin.kdpp.batch.contract.mail.dto.ContractMailDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemWriter;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class ContractMailItemWriter implements ItemWriter<ContractMailDto> {

    private final JavaMailSender mailSender;

    private final MailService mailService;

    @Override
    public void write(List<? extends ContractMailDto> items) throws Exception {
        log.info("계약 만료 알림 메일 발송 시작 - 총 {}건", items.size());

        for (ContractMailDto item : items) {
            try {
                // 기존 MailService를 사용하여 메일 발송
                mailService.sendContractExpiryNotification(item);

            } catch (Exception e) {
                log.error("계약 만료 알림 메일 발송 실패 - 수신자: {}, 오류: {}", item.getEmail(), e.getMessage(), e);
                // 개별 메일 발송 실패시에도 다음 메일은 계속 처리 (MailService에서 예외를 던지지 않음)
            }
        }

        log.info("계약 만료 알림 메일 발송 완료 - 총 {}건 처리", items.size());
    }
}