package com.kdiwin.kdpp.batch.contract.status.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ContractStatusHistoryDto {
    private String contMsgNo;           // 계약번호
    private String beforeStatus;        // 변경 전 상태
    private String afterStatus;         // 변경 후 상태
    private String processType;         // 처리 구분 (COMPLETION, RENEWAL 등)
    private String batchJobName;        // 배치 Job 명
    private String processResult;       // 처리 결과 (SUCCESS, FAIL)
    private String errorMessage;        // 오류 메시지
}
