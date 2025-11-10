package com.kdiwin.kdpp.system.dto;

import com.kdiwin.kdpp.domain.dto.ProgramAuthorityDto;
import lombok.Data;

import java.util.List;

public class PartnerAccountRequest {

    @Data
    public static class GetPartnerAccountListRequest {
        private PartnerAccountListRequestDto dma_search;
    }

    @Data
    public static class PartnerAccountListRequestDto {
        private String memberId;
        private String partnerNm;

        // 페이징
        private int currentPage;
        private int pageSize;
        public int getOffset() { return (currentPage - 1) * pageSize;}
    }

    @Data
    public static class SaveAccountListRequestListRequest {
        private List<PartnerAccountDto> dlt_partnerAccountList;
    }

}
