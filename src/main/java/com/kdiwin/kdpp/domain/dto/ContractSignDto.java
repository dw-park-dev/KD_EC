package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class ContractSignDto extends BaseDto{
    private String partnerId;
    private String formatPartnerId;
    private String partnerNm;
    private String partnerNm2;
    private String partnerAddr;
    private String partnerBizNo;
    private String partnerTel;
    private String sperr;
    private String sperm;

    private String dealClsfct1100;
    private String dealClsfct1300;
    private String dealClsfct1400;
    private String dealClsfct1250;

    private String dealOrg1300;

    private String vend1100;
    private String vend1300;
    private String vend1400;
    private String vend1250;

    private String contPersonNm;

    private String docu1100;
    private String cont1100;
    private String cont1100Sts;

    private String docu1300;
    private String cont1300;
    private String cont1300Sts;

    private String docu1400;
    private String cont1400;
    private String cont1400Sts;

    private String docu1250;
    private String cont1250;
    private String cont1250Sts;
}
