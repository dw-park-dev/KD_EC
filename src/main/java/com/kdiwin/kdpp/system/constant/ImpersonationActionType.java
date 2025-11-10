package com.kdiwin.kdpp.system.constant;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ImpersonationActionType {
    LOGIN("대행처리 로그인"),
    RESTORE("대행처리 복귀");

    private final String description;
}
