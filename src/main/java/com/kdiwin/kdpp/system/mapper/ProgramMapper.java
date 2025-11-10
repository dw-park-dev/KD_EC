package com.kdiwin.kdpp.system.mapper;

import com.kdiwin.kdpp.domain.dto.AuthorityDto;
import com.kdiwin.kdpp.domain.dto.ProgramAuthorityDto;
import com.kdiwin.kdpp.domain.dto.ProgramDto;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.system.dto.ProgramRequest;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SearchProgramAuthorityDto;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SearchProgramRequestDto;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ProgramMapper {
    List<ProgramDto> selectProgram(SearchProgramRequestDto searchProgramRequestDto);

    int insertProgram(ProgramDto programDto);

    int updateProgram(ProgramDto programDto);

    int deleteProgram(ProgramDto programDto);


    List<ProgramAuthorityDto> selectProgramAuthority(SearchProgramAuthorityDto searchProgramAuthorityDto);

    int insertProgramAuthority(ProgramAuthorityDto programAuthorityDto);

    int updateProgramAuthority(ProgramAuthorityDto programAuthorityDto);

    List<AuthorityDto> selectExcludeProgramAuthority(ProgramRequest.SearchExcludeProgramAuthorityRequestDto searchExcludeProgramAuthorityRequestDto);

    List selectProgramAuthorityList(User user);

    int deleteProgramAuthority(ProgramAuthorityDto programAuthorityDto);
}
