package com.kdiwin.kdpp.batch.contract.status.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ContRenewalDataDto {
    private String contMsgNo;
    private String psnr;
    private String contFromDay;
    private String contToDay;
    private String newFromDay;
    private String newToDay;
    private long diffCnt;
}
