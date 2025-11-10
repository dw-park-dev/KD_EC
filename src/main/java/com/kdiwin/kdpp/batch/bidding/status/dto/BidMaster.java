package com.kdiwin.kdpp.batch.bidding.status.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class BidMaster {
    private String bidMsgNo;
    private String bidToDay;
    private String bidTime;
    private String bidSts;
}
