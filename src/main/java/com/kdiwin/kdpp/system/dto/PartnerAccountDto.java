package com.kdiwin.kdpp.system.dto;

import com.kdiwin.kdpp.domain.dto.BaseDto;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class PartnerAccountDto extends BaseDto {
    private String memberId;
    private String partnerCd;
    private String partnerNm;
    private String phoneNo;
    private String passwordInitStatusCd;
    private String joinStatusCd;
    private String delYn;
}
