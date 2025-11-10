package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class ContCommonCodeDto extends BaseDto {
	private String bspCd;
    private String cdInd;
    private String cd;
    private String cdName;
    private String querySeq;
    private String cd2;
    private String cd2Name;
    private String cd3;
    private String cd3Name;
    private String cd4;
    private String cd4Name;
    private String cd5;
    private String cd5Name;
    private String cd6;
    private String cd6Name;
    private String rmk;
    private String useYn;
    private String modEmpNo;
    private String delYn;
}
