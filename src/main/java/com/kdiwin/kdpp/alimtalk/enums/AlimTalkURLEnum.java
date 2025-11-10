package com.kdiwin.kdpp.alimtalk.enums;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum AlimTalkURLEnum {
    BaseURL("https://api.msghub.uplus.co.kr"),
    BaseDevURL("https://api.msghub.uplus.co.kr"),
    GetAuthURL("/auth/v1/kdnavien"),
    GetAuthRefreshURL("/auth/v1/refresh"),
    SendAlimTalk("/msg/v1.2/alimtalk"),
    SendSms("/msg/v1/sms"),
    SendMms("/msg/v1/mms");

    private final String url;
}
