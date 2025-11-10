package com.kdiwin.kdpp.config.crypto.dto;

public record EncReqDto<T>(
        T input,
        String item,
        int type
) {
}
