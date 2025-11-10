package com.kdiwin.kdpp.batch.contract.mail.mapper;

import com.kdiwin.kdpp.batch.contract.mail.dto.AlarmConfigDto;
import com.kdiwin.kdpp.batch.contract.mail.dto.AlarmDataDto;
import com.kdiwin.kdpp.batch.contract.mail.dto.ContractMailDto;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ContractMailMapper {
    /**
     * 계약 만료 알림 메일 Batch
     */

    // 알림 주기 설정 조회 (T_COM_COMCODE에서 EXTD 설정)
    List<AlarmConfigDto> selectAlarmConfigs();
    // 계약 만료 알림 메일 - 기존 데이터 삭제
    void deleteContSendMail();
    // 계약 만료 알림 메일 - 부서별 알림 데이터 생성
    void insertDepartmentAlarmData(AlarmDataDto alarmData);
    // 계약 만료 알림 메일 - 개인별 알림 데이터 생성
    void insertPersonalAlarmData(AlarmDataDto alarmData);
    // 계약 만료 알림 메일 - 전체 메일 발송 대상 조회
    List<ContractMailDto> selectContractMailList();
}
