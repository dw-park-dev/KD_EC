package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
public class ContractAuthDto{
    private String contSts;
    private String contBiz;
    private String contDept;
    private String docuYn;
    private String contCurntPerson;
    private String refDeptSaveYn;
    private String empNo;
    private String contPartnerId;

    // 계약완료 권한
    private String confirmYn;
}
