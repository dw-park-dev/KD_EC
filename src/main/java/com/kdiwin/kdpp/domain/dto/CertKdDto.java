package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.ToString;

@Data
@ToString(callSuper=true)
public class CertKdDto {
    private String companyId;
    private String companyNm;
    private String psnr;
    private String signkeyKd;
    private String createId;
    private String name;
    private String createDate;
    private String companyBizNo;
    private String useYn;
    private String delYn;

    private String empNo;

}
