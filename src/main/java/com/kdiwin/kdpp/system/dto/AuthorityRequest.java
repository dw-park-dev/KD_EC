package com.kdiwin.kdpp.system.dto;

import com.kdiwin.kdpp.domain.dto.AuthorityDto;
import lombok.Data;

import java.util.List;

public class AuthorityRequest {

    @Data
    public static class GetAuthorityRequest {
        private AuthorityRequestDto dma_search;
    }

    @Data
    public static class AuthorityRequestDto {
        private String type;
        private String content;
        private String useYn;
    }

    @Data
    public static class GetAuthorityMemberRequest {
        private AuthorityMemberRequestDto dma_authority;
    }

    @Data
    public static class AuthorityMemberRequestDto {
        private String authorityCd;
    }

    @Data
    public static class GetExcludeAuthorityMemberRequest {
        private ExcludeAuthorityMemberRequesDto dma_search;
    }

    @Data
    public static class ExcludeAuthorityMemberRequesDto {
        private String authorityCd;
        private String type;
        private String content;
    }

    @Data
    public static class SaveAuthorityRequest {
        List<AuthorityDto> dlt_authority;
    }

    @Data
    public static class SaveAuthorityMemberRequest {
        List<AuthorityMemberDto> dlt_authorityMember;
    }

    @Data
    public static class SaveAuthotiryAllRequest {
        List<AuthorityDto> dlt_authority;
        List<AuthorityMemberDto> dlt_authorityMember;
    }

}
