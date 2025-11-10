package com.kdiwin.kdpp.common.dto;

import lombok.Data;

public class VkuRequest {
	@Data
    public static class VkuSearchRequest {
        private VkuSearchRequestDto dma_search;
    }
	
	@Data
    public static class VkuSearchRequestDto {
		private String vkbur;
	    private String kunnr;
    }
}