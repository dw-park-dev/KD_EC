package com.kdiwin.kdpp.bidding.dto;

import com.kdiwin.kdpp.domain.dto.BaseDto;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class BidDtlDto extends BaseDto {
    private String chk;
    private String bidMsgNo;
    private String psnr;
    private String bidPart;
    private String bidPartSpec;
    private String unit;
    private String qty;
    private String curr;
    private String basicPrice;
    private String partnerId;
    private String partnerClass;
    private String partnerNm;
    private String bidSts;
    private String bidStsNm;
    private String bidAuctYn;
    private String bidPrice;
    private String signPartnerNm;
    private String rmk;

    private String dokar;
    private String fileNm;

    private double price1;
    private double amt1;
    private double price2;
    private double amt2;
    private double price3;
    private double amt3;
    private double price4;
    private double amt4;
    private double price5;
    private double amt5;

    private String empNo;
}
