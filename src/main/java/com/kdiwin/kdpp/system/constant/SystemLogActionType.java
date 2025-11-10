package com.kdiwin.kdpp.system.constant;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum SystemLogActionType {
    NONAME("NONAME"),
    AUTH_SAVE("권한저장"),
    LOGIN("로그인"),
    LOGOUT("로그아웃"),
    PWD_CHG_BY_OTP("OTP로패스워드변경");

    private final String description;

}
