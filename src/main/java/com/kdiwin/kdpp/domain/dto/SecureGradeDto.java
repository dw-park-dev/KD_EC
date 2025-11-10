package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class SecureGradeDto extends BaseDto{
    private String cd;
    private String cdName;
}
