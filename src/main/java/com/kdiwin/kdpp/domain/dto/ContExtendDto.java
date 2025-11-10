package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class ContExtendDto extends BaseDto{
    private String contMsgNo;
    private String psnr;
    private String contFromDay;
    private String contToDay;
    private String createDate;
}
