package com.kdiwin.kdpp.domain.constant;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum Authority {
    IMPERSONATE("대행처리 권한"),
    ADMIN("관리자 권한");

    private final String description;
}
