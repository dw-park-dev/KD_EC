package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class ContRefEmpDto extends BaseDto {
    private String contMsgNo;
    private String id;
    private String name;
    private String deptCd;
    private String deptNm;
    private String delYn;
    private String createDate;

}
