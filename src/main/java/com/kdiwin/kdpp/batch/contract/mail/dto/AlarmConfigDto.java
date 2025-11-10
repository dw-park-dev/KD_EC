package com.kdiwin.kdpp.batch.contract.mail.dto;

import lombok.Data;

@Data
public class AlarmConfigDto {
    private String cd;        // A, B, C
    private String cdName;    // 1개월, 3개월, 6개월
    private Integer diffDay;  // 44, 104, 194
}
