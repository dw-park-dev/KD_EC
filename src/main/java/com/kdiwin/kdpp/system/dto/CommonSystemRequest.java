package com.kdiwin.kdpp.system.dto;

import lombok.Data;

public class CommonSystemRequest {

    @Data
    public static class GetPartnerListRequest {
        private GetPartnerListRequestDto dma_search;
    }

    @Data
    public static class GetPartnerListRequestDto {
        private String keyword;
    }

}
