package com.kdiwin.kdpp.bidding.dto;

import com.kdiwin.kdpp.domain.dto.BaseDto;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

import java.time.LocalDateTime;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class BidMstDto extends BaseDto {
    private String bidMsgNo;
    private String bidNo;
    private String bidSts;
    private String bidStsNm;
    private String bidWay;
    private String bidWayNm;
    private String bidKind;
    private String bidKindNm;
    private String bidAuctInfo;
    private String bidAuctInfoNm;
    private String dlvCon;
    private String dlvConNm;
    private String dlvTerms;
    private String dlvTermsNm;
    private String bidDoc;
    private String bidDocNm;
    private String bidSubject;
    private String bidId;
    private String bidIdNm;
    private String bidBizNo;
    private String bidAddress;
    private String bidPerson;
    private String bidPersonNm;
    private String bidCurntPerson;
    private String bidCurntPersonNm;
    private String bidDept;
    private String bidDeptNm;
    private String bidDeptTel;
    private String bidPersonHp;
    private String bidDay;
    private String bidOpenDay;
    private String bidFromDay;
    private String bidToDay;
    private String bidTime;
    private String signkeyKd;
    private String signKdEmp;
    private String signKdDate;
    private String signKdEmpNm;
    private String remark;
    private String deleteYn;
    private String updateId;
    private String updateIdNm;
    private String updateDate;
    private String createId;
    private String createIdNm;
    private String createDate;

    private String partnerId;
    private String partnerClass;
    private String signKeyPartner;
    private String signPartnerNm;
    private String rmk;

    private String empNo;
    private String partnerYn;
}
