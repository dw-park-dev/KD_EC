package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class CommonCodeDto extends BaseDto {
    private String grpCd;
    private String comCd;
    private String codeNm;
    private Integer sortOrder;
    private String useYn;
    private String attrValue1;
    private String attrValue2;
    private String attrValue3;
    private String note;
    private String cd3;
}
