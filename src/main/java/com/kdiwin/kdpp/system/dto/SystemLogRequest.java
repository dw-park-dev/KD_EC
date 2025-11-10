package com.kdiwin.kdpp.system.dto;

import lombok.Data;

public class SystemLogRequest {

    @Data
    public static class GetImpersonationLogRequest {
        private GetImpersonationLogRequestDto dma_search;
    }

    @Data
    public static class GetImpersonationLogRequestDto {
        private String impersonatorId;
        private String impersonatorNm;
        private String targetPartnerNm;
        private String actionType;
        private String fromDate;
        private String toDate;

        // 페이징
        private int currentPage;
        private int pageSize;
        public int getOffset() { return (currentPage - 1) * pageSize;}
    }

    @Data
    public static class GetSystemLogRequest {
        private GetSystemLogRequestDto dma_search;
    }

    @Data
    public static class GetSystemLogRequestDto {
        private String memberId;
        private String actionType;
        private String fromDate;
        private String toDate;

        // 페이징
        private int currentPage;
        private int pageSize;
        public int getOffset() { return (currentPage - 1) * pageSize;}
    }

    // ----------------- 권한변경 로그 ---------------------
    @Data
    public static class GetAuthChangeLogRequest {
        private GetAuthChangeLogRequestDto dma_search;
    }

    @Data
    public static class GetAuthChangeLogRequestDto {
        private String memberId;
        private String changeType;
        private String fromDate;
        private String toDate;

        // 페이징
        private int currentPage;
        private int pageSize;
        public int getOffset() { return (currentPage - 1) * pageSize;}
    }

    // ------------- 대리점 계정 등록/수정 로그 -------------
    @Data
    public static class GetPartnerMngLogListRequest {
        private GetPartnerMngLogListRequestDto dma_search;
    }

    @Data
    public static class GetPartnerMngLogListRequestDto {
        private String memberId;
        private String actionType;
        private String fromDate;
        private String toDate;

        // 페이징
        private int currentPage;
        private int pageSize;
        public int getOffset() { return (currentPage - 1) * pageSize;}
    }


    // ------------- 개인정보파기 로그 -------------
    @Data
    public static class GetPersonalInfoDelLogListRequest {
        private GetPersonalInfoDelLogListRequestDto dma_search;
    }

    @Data
    public static class GetPersonalInfoDelLogListRequestDto {
        private String searchKeyword;
        private String disposalType;
        private String fromDate;
        private String toDate;

        // 페이징
        private int currentPage;
        private int pageSize;
        public int getOffset() { return (currentPage - 1) * pageSize;}
    }
}
