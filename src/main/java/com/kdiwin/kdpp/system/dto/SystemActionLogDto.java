package com.kdiwin.kdpp.system.dto;

import lombok.Data;

import javax.persistence.Column;
import java.time.LocalDateTime;

@Data
public class SystemActionLogDto {
    private String memberId;
    private String actionTime;
    private String actionType;
    private String impersonatedBy;          // 대행처리자
    private String errorMessage;
    private String requestUri;
    private String ipAddress;
    private String browserInfo;
}
