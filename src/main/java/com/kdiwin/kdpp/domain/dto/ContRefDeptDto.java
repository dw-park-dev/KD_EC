package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class ContRefDeptDto extends BaseDto {
    private String contMsgNo;
    private String deptCd;
    private String deptNm;
    private String delYn;
    private String createDate;

    private String empNo;
}
