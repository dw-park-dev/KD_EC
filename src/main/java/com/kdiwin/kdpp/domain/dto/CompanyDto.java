package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class CompanyDto extends BaseDto{
	private String companyId;
    private String companyNm;
    private String companyAddr;
    private String companyZip;
    private String companyRep;
    private String companyBizNo;
    private String companyBizNm;
    private String companyTel;
    private String companyFax;
    private String useYn;
    private String delYn;
    private String modEmpNo;
}
