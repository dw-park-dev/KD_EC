package com.kdiwin.kdpp.system.service;

import com.kdiwin.kdpp.domain.dto.AuthorityDto;
import com.kdiwin.kdpp.domain.dto.ProgramAuthorityDto;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SearchProgramAuthorityDto;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SearchExcludeProgramAuthorityRequestDto;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SearchProgramRequestDto;
import com.kdiwin.kdpp.domain.dto.ProgramDto;

import java.util.List;
import java.util.Map;

public interface ProgramService {
    List<ProgramDto> searchProgram(SearchProgramRequestDto searchProgramRequestDto);

    Map saveProgram(List<ProgramDto> programDtoList);

    List<ProgramAuthorityDto> searchProgramAuthority(SearchProgramAuthorityDto dmaProgram);

    Map saveProgramAuthority(List<ProgramAuthorityDto> programAuthorityDtoList);

    Map saveProgramAll(List<ProgramDto> dltProgram, List<ProgramAuthorityDto> dltProgramAuthority);

    List<AuthorityDto> searchExcludeProgramAuthority(SearchExcludeProgramAuthorityRequestDto dmaSearch);
}
