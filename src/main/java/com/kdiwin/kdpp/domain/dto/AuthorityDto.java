package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class AuthorityDto extends BaseDto {
    private String authorityCd;
    private String authorityNm;
    private String useYn;
    private String note;
}
