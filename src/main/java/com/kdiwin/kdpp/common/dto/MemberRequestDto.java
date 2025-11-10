package com.kdiwin.kdpp.common.dto;

import com.kdiwin.kdpp.domain.dto.EmployeeDto;
import com.kdiwin.kdpp.domain.dto.MemberDto;
import com.kdiwin.kdpp.domain.dto.PageDto;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

import java.util.List;

public class MemberRequestDto {

    @Data
    public static class MemberSearchRequest {
        private MemberSearchRequestDto dma_search;
    }

    @Data
    @ToString(callSuper=true)
    @EqualsAndHashCode(callSuper = true)
    public static class MemberSearchRequestDto extends PageDto {
        private String keyword;
    }

    @Data
    public static class DeleteMemberListRequest {
        private List<EmployeeRequestDto.DeleteUserListRequestsDto> dlt_delete;
    }

    @Data
    public static class DeleteMemberListRequestsDto {
        private String memberId;
    }

    @Data
    public static class SaveMemberListRequest {
        private List<MemberDto> dlt_memberList;
    }
}
