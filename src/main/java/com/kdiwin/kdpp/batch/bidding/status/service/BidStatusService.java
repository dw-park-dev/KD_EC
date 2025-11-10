package com.kdiwin.kdpp.batch.bidding.status.service;

import com.kdiwin.kdpp.batch.bidding.status.dto.BidMaster;

import java.util.List;

public interface BidStatusService {

    /**
     * 입찰 마감 처리 대상 조회
     * BID_STS = 'B'인 입찰 목록을 반환
     *
     * @return 입찰 마감 처리 대상 목록
     */
    List<BidMaster> selectBidTargetList();

    /**
     * 입찰 상태를 마감으로 변경
     * BID_STS를 'B'에서 'C'로 업데이트
     *
     * @param bidMsgno 입찰 메시지 번호
     */
    void updateBidStatusToClose(String bidMsgno);
}
