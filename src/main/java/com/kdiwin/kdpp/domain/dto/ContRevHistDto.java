package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class ContRevHistDto extends BaseDto{
    private String reqDocNo;
    private String reqDocName;
    private String reqDocUrl;
    private String conName;
    private String licenseName;
    private String reqComp;
    private String reqDept;
    private String reqName;
    private String reqDate;
    private String licenseType;  // 법인/개인 사업자
    private String mngName;
    private String mngDate;
    private String replyDate;
    private String replyDocNo;
    private String replyDocUrl;
    private String conStatus;    // 의뢰서상신/완료 등
    private String remark;
}
