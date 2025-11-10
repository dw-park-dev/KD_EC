package com.kdiwin.kdpp.batch.contract.status.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ContMstDto {
    private String contMsgNo;
    private String contBiz;
    private String contKind;
    private String contFromDay;
    private String contToDay;
    private String autoRenewYn;
    private String contSts;
}
