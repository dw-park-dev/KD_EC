package com.kdiwin.kdpp.batch.bidding.status.service.impl;

import com.kdiwin.kdpp.batch.bidding.status.dto.BidMaster;
import com.kdiwin.kdpp.batch.bidding.status.mapper.BidStatusMapper;
import com.kdiwin.kdpp.batch.bidding.status.service.BidStatusService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class BidStatusServiceImpl implements BidStatusService {

    private final BidStatusMapper bidStatusMapper;

    @Override
    @Transactional(readOnly = true)
    public List<BidMaster> selectBidTargetList() {
        return bidStatusMapper.selectBidTargetList();
    }

    @Override
    public void updateBidStatusToClose(String bidMsgno) {
        int updatedRows = bidStatusMapper.updateBidStatusToClose(bidMsgno);

        if (updatedRows == 0) {
            log.warn("입찰 상태 업데이트 실패 - 대상 없음. bidMsgno: {}", bidMsgno);
        } else {
            log.debug("입찰 상태 업데이트 성공 - bidMsgno: {}", bidMsgno);
        }
    }
}