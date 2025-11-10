package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class ContPartnerDto extends BaseDto{
    private String partnerId;
    private String formatPartnerId;
    private String partnerClass;
    private String partnerClassNm;
    private String partnerNm;
    private String partnerNm2;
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
    private String modEmpNo;
    private String partnerKdGrp;
    private String partnerVkGrp;
    private String sperr;
    private String sperm;
    private String status;
    private String hStatus;
}
