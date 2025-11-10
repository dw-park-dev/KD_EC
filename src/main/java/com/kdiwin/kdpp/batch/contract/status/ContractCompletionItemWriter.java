package com.kdiwin.kdpp.batch.contract.status;

import com.kdiwin.kdpp.batch.contract.status.dto.ContMstDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContractStatusHistoryDto;
import com.kdiwin.kdpp.batch.contract.status.service.ContractStatusService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemWriter;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class ContractCompletionItemWriter implements ItemWriter<ContMstDto> {

    private final ContractStatusService contractStatusService;
    private static final String BATCH_JOB_NAME = "ContractCompletionJob";
    private static final String PROCESS_TYPE = "COMPLETION";

    @Override
    public void write(List<? extends ContMstDto> items) throws Exception {
        log.info("계약완료 처리 시작 - 총 {}건", items.size());

        for (ContMstDto item : items) {
            String beforeStatus = item.getContSts();  // 변경 전 상태 (C)
            String afterStatus = "D";  // 변경 후 상태

            try {
                // 계약 상태를 'C'에서 'D'로 변경
                contractStatusService.updateContractStatusToComplete(item.getContMsgNo());

                // 성공 이력 저장
                ContractStatusHistoryDto history = ContractStatusHistoryDto.builder()
                        .contMsgNo(item.getContMsgNo())
                        .beforeStatus(beforeStatus)
                        .afterStatus(afterStatus)
                        .processType(PROCESS_TYPE)
                        .batchJobName(BATCH_JOB_NAME)
                        .processResult("SUCCESS")
                        .errorMessage(null)
                        .build();

                contractStatusService.insertContractStatusHistory(history);
                log.debug("계약완료 처리 성공 - 계약번호: {}", item.getContMsgNo());

            } catch (Exception e) {
                log.error("계약완료 처리 실패 - 계약번호: {}, 오류: {}", item.getContMsgNo(), e.getMessage(), e);

                // 실패 이력 저장
                try {
                    ContractStatusHistoryDto history = ContractStatusHistoryDto.builder()
                            .contMsgNo(item.getContMsgNo())
                            .beforeStatus(beforeStatus)
                            .afterStatus(afterStatus)
                            .processType(PROCESS_TYPE)
                            .batchJobName(BATCH_JOB_NAME)
                            .processResult("FAIL")
                            .errorMessage(e.getMessage())
                            .build();

                    contractStatusService.insertContractStatusHistory(history);
                } catch (Exception historyException) {
                    log.error("이력 저장 실패 - 계약번호: {}, 오류: {}", item.getContMsgNo(), historyException.getMessage());
                }
                // 개별 처리 실패시에도 다음 건은 계속 처리
            }
        }

        log.info("계약완료 처리 완료 - 총 {}건 처리", items.size());
    }
}