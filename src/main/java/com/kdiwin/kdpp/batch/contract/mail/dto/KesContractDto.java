package com.kdiwin.kdpp.batch.contract.mail.dto;

import lombok.Data;
import lombok.ToString;

@Data
@ToString(callSuper=true)
public class KesContractDto {
    private String reqDocUrl;
    private String conName;
    private String licenseName;
    private String licenseType;  // 법인/개인 사업자
}
