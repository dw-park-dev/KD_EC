package com.kdiwin.kdpp.batch.contract.mail.service.impl;

import com.kdiwin.kdpp.batch.contract.mail.dto.AlarmConfigDto;
import com.kdiwin.kdpp.batch.contract.mail.dto.AlarmDataDto;
import com.kdiwin.kdpp.batch.contract.mail.dto.ContractMailDto;
import com.kdiwin.kdpp.batch.contract.mail.mapper.ContractMailMapper;
import com.kdiwin.kdpp.batch.contract.mail.service.ContractMailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class ContractMailServiceImpl implements ContractMailService {

    private final ContractMailMapper contractMailMapper;

    // 메일 알림발송 배치 초기화
    @Override
    @Transactional
    public void initializeContractMailData() {
        // 기존 데이터 삭제
        contractMailMapper.deleteContSendMail();

        // 알림 주기 설정 조회 (A, B, C)
        List<AlarmConfigDto> alarmConfigs = contractMailMapper.selectAlarmConfigs();

        for (AlarmConfigDto config : alarmConfigs) {
            String targetDate = LocalDate.now().plusDays(config.getDiffDay())
                    .format(DateTimeFormatter.ofPattern("yyyyMMdd"));

            AlarmDataDto alarmDataDto = new AlarmDataDto();
            alarmDataDto.setTargetDate(targetDate);
            alarmDataDto.setAlarmKind(config.getCd());

            contractMailMapper.insertDepartmentAlarmData(alarmDataDto);
            contractMailMapper.insertPersonalAlarmData(alarmDataDto);
        }
    }

    /**
     * 전체 메일 발송 대상 조회 (부서별 + 개인별)
     */
    @Override
    @Transactional(readOnly = true)
    public List<ContractMailDto> selectAllMailList() {
        List<ContractMailDto> mailList = contractMailMapper.selectContractMailList();
        log.info("메일 발송 대상 조회 완료 - 총 {}건", mailList.size());
        return mailList;
    }
}
