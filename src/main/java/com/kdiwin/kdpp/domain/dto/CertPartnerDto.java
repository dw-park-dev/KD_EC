package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.ToString;

@Data
@ToString(callSuper=true)
public class CertPartnerDto {
    private String partnerId;
    private String formatPartnerId;
    private String partnerClass;
    private String partnerClassNm;
    private String partnerNm;
    private String partnerNm2;
    private String psnr;         // 일련번호
    private String signkeyKd;    // 공인인증키
    private String createDate;   // 공인인증 일자 (B 타입)
    private String partnerAddr;
    private String partnerZip;
    private String partnerRep;
    private String partnerBizNo;
    private String partnerBizNm;
    private String partnerTel;
    private String partnerHp;
    private String partnerFax;
    private String partnerEmail;
    private String useYn;
    private String delYn;

    private String contBiz;

}
