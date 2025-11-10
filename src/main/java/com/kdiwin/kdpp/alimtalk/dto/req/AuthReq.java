package com.kdiwin.kdpp.alimtalk.dto.req;

import lombok.*;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthReq {
    private String apiKey;
    private String apiPwd;
}
