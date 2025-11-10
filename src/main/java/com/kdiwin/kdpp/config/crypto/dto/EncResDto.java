package com.kdiwin.kdpp.config.crypto.dto;

public record EncResDto<T>(
        boolean result,
        T value
) {
}
