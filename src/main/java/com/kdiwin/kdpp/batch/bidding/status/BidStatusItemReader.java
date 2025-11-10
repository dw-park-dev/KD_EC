package com.kdiwin.kdpp.batch.bidding.status;

import com.kdiwin.kdpp.batch.bidding.status.dto.BidMaster;
import com.kdiwin.kdpp.batch.bidding.status.service.BidStatusService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemReader;
import org.springframework.stereotype.Component;
import org.springframework.util.ObjectUtils;

import java.util.Iterator;

@Component
@RequiredArgsConstructor
@Slf4j
public class BidStatusItemReader implements ItemReader<BidMaster> {

    private final BidStatusService bidStatusService;
    private Iterator<BidMaster> iterator;
    private boolean initialized = false;

    @Override
    public BidMaster read() throws Exception {
        if (!initialized) {
            log.info("입찰 마감 처리 대상 데이터 조회 시작");
            // 입찰 진행중 상태(BID_STS = 'B')인 입찰 조회
            iterator = bidStatusService.selectBidTargetList().iterator();
            initialized = true;
            log.info("입찰 마감 처리 대상 데이터 조회 완료");
        }

        if (ObjectUtils.isEmpty(iterator)) {
            return null;
        }

        return iterator.hasNext() ? iterator.next() : null;
    }
}