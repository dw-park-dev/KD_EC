package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class EmployeeDto extends BaseDto{
    private String id;
    private String name;
    private String deptCd;
    private String deptNm;
    private String jikgub;
    private String chiefYn;
    private String email;
    private String tel;
    private String mobile;
    private String passYn;
    private String loginYn;
    private String passwd;
    private String secureGrade;
    private String modEmpNo;
}
