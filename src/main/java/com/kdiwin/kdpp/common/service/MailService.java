package com.kdiwin.kdpp.common.service;

import com.kdiwin.kdpp.common.dto.MailRequestDto;
import com.kdiwin.kdpp.batch.contract.mail.dto.ContractMailDto;

public interface MailService {
    // 법무팀 점검 알림 메일 발송
    void sendCancelNotification(MailRequestDto mailRequestDto);

    // 계약 만료 알림 메일 발송
    void sendContractExpiryNotification(ContractMailDto contractMailDto);
}
