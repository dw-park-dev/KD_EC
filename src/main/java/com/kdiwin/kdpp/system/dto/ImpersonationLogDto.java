package com.kdiwin.kdpp.system.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class ImpersonationLogDto {
    private String impersonatorId;    // 대행자 ID
    private String impersonatorNm;
    private String targetUserId;      // 대상자 ID
    private String targetPartnerNm;
    private String actionType;        // 액션 타입 (LOGIN/RESTORE)
    private String actionDate;
}
