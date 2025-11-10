package com.kdiwin.kdpp.system.dto;

import com.kdiwin.kdpp.domain.dto.BaseDto;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
public class PersonalInfoDelLogDto {
    private String targetTable;         // 대상 테이블명
    private String targetPk;            // 대상 데이터 PK
    private String disposalType;        // 파기 유형 (DELETION:삭제, ANONYMIZATION:익명화 )
    private String disposalReason;      // 파기 사유 (법정 보관기간 만료, 회원 탈퇴 등)
    private String disposalKunnr;       // 파기된 고객 ID
    private String disposalMemberId;    // 파기된 고객 로그인 계정
    private String disposalMemberNm;    // 파기된 고객명
    private String regDt;               // 처리일시
}
