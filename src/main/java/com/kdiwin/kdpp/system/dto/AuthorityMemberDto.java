package com.kdiwin.kdpp.system.dto;

import com.kdiwin.kdpp.domain.dto.BaseDto;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class AuthorityMemberDto extends BaseDto {
    private String authorityCd;
    private String memberId;
    private String memberNm;
    private String partnerCd;
    private String partnerNm;
    private String deptNm;
}
