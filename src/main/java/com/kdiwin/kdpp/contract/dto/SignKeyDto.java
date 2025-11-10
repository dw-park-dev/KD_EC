package com.kdiwin.kdpp.contract.dto;

import lombok.Data;

@Data
public class SignKeyDto {
    private String companyId;
    private String psnr;
    private String signKeyKd;
    private String createId;
    private String createDate;
    private String useYn;
    private String delYn;

    // 협력사
    private String contPartnerId;
    private String contBiz;
}
