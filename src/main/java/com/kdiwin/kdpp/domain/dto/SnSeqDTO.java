package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class SnSeqDTO extends BaseDto {
    private String bspCd;
    private String snInd;
    private String snKey;
    private String snSeq;
}
