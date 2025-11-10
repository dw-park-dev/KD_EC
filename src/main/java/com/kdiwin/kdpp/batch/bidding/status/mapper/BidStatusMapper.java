package com.kdiwin.kdpp.batch.bidding.status.mapper;

import com.kdiwin.kdpp.batch.bidding.status.dto.BidMaster;
import org.apache.ibatis.annotations.Mapper;
import org.springframework.data.repository.query.Param;

import java.util.List;

@Mapper
public interface BidStatusMapper {
    /**
     * 입찰 마감 처리 대상 조회
     * BID_STS = 'B'인 입찰 목록을 반환
     */
    List<BidMaster> selectBidTargetList();

    /**
     * 입찰 상태를 마감으로 변경
     * BID_STS를 'B'에서 'C'로 업데이트
     */
    int updateBidStatusToClose(@Param("bidMsgno") String bidMsgno);
}
