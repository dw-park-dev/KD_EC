package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class ProgramDto extends BaseDto {
    private String programCd;
    private String programNm;
    private String programGroupCd;
    private String srcPath;
    private String useYn;
    private String note;
    
    // ------------    
    private String programGroupNm;
}