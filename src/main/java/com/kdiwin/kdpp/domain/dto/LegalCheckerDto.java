package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data@ToString(callSuper=true)
public class LegalCheckerDto{
    private String empNo;
    private String name;
    private String email;
}
