package com.kdiwin.kdpp.batch.contract.status;

import com.kdiwin.kdpp.batch.contract.status.dto.ContCodeDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContMstDto;
import com.kdiwin.kdpp.batch.contract.status.service.ContractStatusService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemProcessor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class ContractCompletionItemProcessor implements ItemProcessor<ContMstDto, ContMstDto> {

    private final ContractStatusService contractStatusService;

    @Override
    public ContMstDto process(ContMstDto item) throws Exception {
        log.debug("계약완료 처리 - 계약번호: {}, 계약구분: {}, 계약사업: {}",
                item.getContMsgNo(), item.getContKind(), item.getContBiz());

        try {
            // 계약 코드 조회
            ContCodeDto code = contractStatusService.selectContractCode(item.getContKind());

            if (code != null) {
                // 조건 확인: CONT_BIZ가 CD2 또는 CD3와 일치하는 경우만 업데이트 대상
                if (item.getContBiz().equals(code.getCd2()) || item.getContBiz().equals(code.getCd3())) {
                    log.debug("계약완료 처리 대상 - 계약번호: {}", item.getContMsgNo());
                    return item;  // 업데이트 대상
                }
            }
        } catch (Exception e) {
            log.error("계약완료 처리 중 오류 발생 - 계약번호: {}, 오류: {}", item.getContMsgNo(), e.getMessage(), e);
        }

        return null;  // 업데이트 하지 않음
    }
}