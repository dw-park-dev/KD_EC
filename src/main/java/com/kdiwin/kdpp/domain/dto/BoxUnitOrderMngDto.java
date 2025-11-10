package com.kdiwin.kdpp.domain.dto;

import java.time.LocalDateTime;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class BoxUnitOrderMngDto extends BaseDto {
    private String matnr;
    private Double orderCnt;
    private LocalDateTime saveDttm;
    private String remark;
    private String useYn;
}
