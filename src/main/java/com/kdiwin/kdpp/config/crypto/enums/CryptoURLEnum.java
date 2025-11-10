package com.kdiwin.kdpp.config.crypto.enums;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum CryptoURLEnum {
    BaseURL("http://172.17.21.38:8080/"),
    TokenURL("apijwt/authenticate"),
    EncURL("apijwt/enc");

    private final String url;
}
