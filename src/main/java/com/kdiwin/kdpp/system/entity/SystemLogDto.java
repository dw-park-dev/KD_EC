package com.kdiwin.kdpp.system.entity;

import javax.persistence.Entity;
import javax.persistence.Table;
import javax.persistence.Id;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Column;
import java.time.LocalDateTime;

import lombok.*;


@Entity
@Table(name = "EC_SYSTEM_LOG")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SystemLogDto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "LOG_ID")
    private Long logId;

    @Column(name = "MEMBER_ID")
    private String memberId;

    @Column(name = "ACTION_TIME")
    private LocalDateTime actionTime;

    @Column(name = "ACTION_TYPE")
    private String actionType;

//    @Column(name = "IMPERSONATED_BY", nullable = true)
//    private String impersonatedBy;          // 대행처리자

    @Column(name = "STATUS")
    private String status;

    @Column(name = "ERROR_MESSAGE", nullable = true)
    private String errorMessage;

    @Column(name = "REQUEST_URI")
    private String requestUri;

    @Column(name = "IP_ADDRESS")
    private String ipAddress;

    @Column(name = "BROWSER_INFO")
    private String browserInfo;


}
