package com.kdiwin.kdpp.system.dto;

import com.kdiwin.kdpp.domain.dto.ProgramAuthorityDto;
import com.kdiwin.kdpp.domain.dto.ProgramDto;
import lombok.Data;

import java.util.List;

public class ProgramRequest {

    @Data
    public static class SearchProgramRequest {
        private SearchProgramRequestDto dma_search;
    }

    @Data
    public static class SearchProgramRequestDto {
        private String programGroupCd;
        private String program;
        private String useYn;
    }

    @Data
    public static class SaveProgramRequest {
        private List<ProgramDto> dlt_program;
    }

    @Data
    public static class SaveProgramResponse {
        private List<ProgramDto> dlt_program;
    }

    @Data
    public static class SearchProgramAuthorityRequest {
        private SearchProgramAuthorityDto dma_program;
    }

    @Data
    public static class SearchProgramAuthorityDto {
        private String programCd;
    }

    @Data
    public static class SaveProgramAuthorityRequest {
        private List<ProgramAuthorityDto> dlt_programAuthority;
    }

    @Data
    public static class SaveProgramAllRequest {
        private List<ProgramDto> dlt_program;
        private List<ProgramAuthorityDto> dlt_programAuthority;
    }

    @Data
    public static class SearchExcludeProgramAuthorityRequest {
        private SearchExcludeProgramAuthorityRequestDto dma_search;
    }

    @Data
    public static class SearchExcludeProgramAuthorityRequestDto {
        private String programCd;
        private String searchWord;
    }
}
