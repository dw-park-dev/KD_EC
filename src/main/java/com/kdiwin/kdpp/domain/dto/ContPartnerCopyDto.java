package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class ContPartnerCopyDto extends BaseDto{
    private String contIdNm;
    private String contPartnerId;
    private String formatedPartnerId;
    private String contPartnerClass;
    private String contPartnerNm;
    private String contPartnerNm2;
    private String contPartnerAddr;
    private String contPartnerZip;
    private String contPartnerRep;
    private String contPartnerBizNo;
    private String contPartnerBizNm;
    private String contPartnerTel;
    private String contPartnerHp;
    private String contPartnerFax;
    private String contPartnerEmail;
    private String useYn;
    private String delYn;
    private String modEmpNo;
    private String contPartnerKdGrp;
    private String contPartnerVkGrp;
    private String sperr;
    private String sperm;
    private String status;
    private String hStatus;
}
