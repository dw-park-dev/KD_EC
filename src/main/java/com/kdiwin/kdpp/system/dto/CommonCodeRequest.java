package com.kdiwin.kdpp.system.dto;

import com.kdiwin.kdpp.domain.dto.CommonCodeDto;
import com.kdiwin.kdpp.domain.dto.CommonGroupDto;
import lombok.Data;

import java.util.List;

public class CommonCodeRequest {
    @Data
    public static class CommonGroupListRequest {
        private CommonGroupRequestDto dma_search;
    }

    @Data
    public static class CommonGroupRequestDto {
        private String type;
        private String content;
        private String useYn;
    }

    @Data
    public static class CommonCodeListRequest {
        private CommonCodeRequestDto dma_commonGrp;
    }

    @Data
    public static class CommonCodeRequestDto {
        private String grpCd;
    }

    @Data
    public static class SaveCommonGrpAllRequest {
        private List<CommonGroupDto> dlt_commonGrp;
        private List<CommonCodeDto> dlt_commonCode;
    }

    @Data
    public static class SaveCommonGrpListRequest {
        private List<CommonGroupDto> dlt_commonGrp;
    }

    @Data
    public static class SaveCommonCodeListRequest {
        private List<CommonCodeDto> dlt_commonCode;
    }

}
