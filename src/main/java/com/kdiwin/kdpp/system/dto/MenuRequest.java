package com.kdiwin.kdpp.system.dto;

import com.kdiwin.kdpp.domain.dto.MenuDto;
import lombok.Data;

import java.util.List;

public class MenuRequest {

    @Data
    public static class SearchMenuRequest {
        private SearchMenuRequestDto dma_search;
    }

    @Data
    public static class SearchMenuRequestDto {
        private String type;
        private String content;
    }
    @Data
    public static class SaveMenuRequest {
        private List<MenuDto> dlt_menu;
    }

    @Data
    public static class GetSubMenuRequest {
        private GetSubMenuRequestDto dma_getSubMenu;
    }

    @Data
    public static class GetSubMenuRequestDto {
        private String memberId;
        private String menuCd;
    }

}
