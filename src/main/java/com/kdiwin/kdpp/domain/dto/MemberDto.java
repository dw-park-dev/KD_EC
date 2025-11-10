package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class MemberDto extends BaseDto{
    private String memberId;
    private String memberNm;
    private String email;
    private String phoneNo;
    private String joinStatusCd;
    private String partnerCd;
    private String partnerNm;
    private String createDate;
    private String authorityCd;

}
