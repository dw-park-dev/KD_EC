package com.kdiwin.kdpp.batch.contract.mail.service;

import com.kdiwin.kdpp.batch.contract.mail.dto.ContractMailDto;

import java.util.List;

public interface ContractMailService {

    // 메일알림 Batch
    void initializeContractMailData();
    List<ContractMailDto> selectAllMailList();
}
