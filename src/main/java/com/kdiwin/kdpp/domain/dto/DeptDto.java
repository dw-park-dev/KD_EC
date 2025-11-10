package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class DeptDto extends BaseDto {
    private String deptCd;
    private String deptNm;
    private String companyNm;
}
