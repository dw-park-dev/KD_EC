package com.kdiwin.kdpp.login.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class LoginResponse {
    @Builder.Default private String tokenType = "Bearer";
    private String accessToken;
    private String refreshToken;
    private Long expiresIn;
    private String partnerCd;
    private String partnerNm;
    private String memberId;
    private String memberNm;
    private String deptCd;
    private String deptNm;
    private String loginType;
}
