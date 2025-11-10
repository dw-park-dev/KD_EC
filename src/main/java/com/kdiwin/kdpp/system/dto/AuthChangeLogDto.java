package com.kdiwin.kdpp.system.dto;

import lombok.*;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AuthChangeLogDto {
    private String memberId;
    private String memberNm;
    private String changerId;
    private String changerNm;
    private String changeType;      // C: 추가, D: 삭제
    private String oldAuths;
    private String newAuths;
    private String changeDate;
}
