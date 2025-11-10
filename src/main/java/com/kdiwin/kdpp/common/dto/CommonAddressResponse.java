package com.kdiwin.kdpp.common.dto;

import lombok.Builder;

@Builder
public record CommonAddressResponse(
        String address,
        String roadAddress,
        String zipNumber
) {
}
