package com.kdiwin.kdpp.batch.bidding.status;

import com.kdiwin.kdpp.batch.bidding.status.dto.BidMaster;
import com.kdiwin.kdpp.batch.bidding.status.service.BidStatusService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemWriter;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class BidStatusItemWriter implements ItemWriter<BidMaster> {

    private final BidStatusService bidStatusService;

    @Override
    public void write(List<? extends BidMaster> items) throws Exception {
        log.info("입찰 마감 처리 시작 - 총 {}건", items.size());

        for (BidMaster item : items) {
            try {
                // 입찰 상태를 'B'(진행중)에서 'C'(마감)로 변경
                bidStatusService.updateBidStatusToClose(item.getBidMsgNo());
                log.debug("입찰 마감 처리 성공 - 입찰번호: {}", item.getBidMsgNo());

            } catch (Exception e) {
                log.error("입찰 마감 처리 실패 - 입찰번호: {}, 오류: {}", item.getBidMsgNo(), e.getMessage(), e);
                // 개별 처리 실패시에도 다음 건은 계속 처리
            }
        }

        log.info("입찰 마감 처리 완료 - 총 {}건 처리", items.size());
    }
}