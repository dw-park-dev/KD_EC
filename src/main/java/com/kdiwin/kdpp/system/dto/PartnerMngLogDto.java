package com.kdiwin.kdpp.system.dto;

import com.kdiwin.kdpp.domain.dto.BaseDto;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class PartnerMngLogDto extends BaseDto {
    private String memberId;
    private String partnerNm;
    private String actionType;
    private String actionTime;
    private String updatedById;
    private String updatedByNm;
}
