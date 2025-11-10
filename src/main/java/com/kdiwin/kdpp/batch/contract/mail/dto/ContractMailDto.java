package com.kdiwin.kdpp.batch.contract.mail.dto;

import lombok.Data;

@Data
public class ContractMailDto {
    private String email;
    private String contToDay;
    private Integer cnt;
    private String contMsgNo;
    private String contPartnerId;
    private String contPartnerNm;
    private String contDept;
    private String contPerson;
    private String clsfct; // A: 부서별, B: 개인별

}
