package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class ProgramAuthorityDto extends BaseDto {
    private String programCd;
    private String authorityCd;
    private String authorityNm;
    private String authSelectYn;
    private String authSaveYn;
    private String authExcelYn;
}
