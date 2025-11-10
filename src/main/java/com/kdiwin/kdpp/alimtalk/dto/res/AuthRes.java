package com.kdiwin.kdpp.alimtalk.dto.res;

import lombok.*;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class AuthRes {
    private String code;
    private String message;
    private AuthData data;


    @Getter @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @ToString
    public static class AuthData {
        private String token;
        private String refreshToken;
    }

}
