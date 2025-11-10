package com.kdiwin.kdpp.system.service.impl;

import com.kdiwin.kdpp.domain.dto.AuthorityDto;
import com.kdiwin.kdpp.domain.dto.ProgramAuthorityDto;
import com.kdiwin.kdpp.domain.dto.ProgramDto;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SearchExcludeProgramAuthorityRequestDto;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SearchProgramAuthorityDto;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SearchProgramRequestDto;
import com.kdiwin.kdpp.system.mapper.ProgramMapper;
import com.kdiwin.kdpp.system.service.ProgramService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ProgramServiceImpl implements ProgramService {

    private final ProgramMapper programMapper;

    @Override
    public List<ProgramDto> searchProgram(SearchProgramRequestDto searchProgramRequestDto) {
        return programMapper.selectProgram(searchProgramRequestDto);
    }

    @Override
    public Map saveProgram(List<ProgramDto> programDtoList) {
        int iCnt = 0;
        int uCnt = 0;
        int dCnt = 0;

        for (ProgramDto programDto : programDtoList) {
            String rowStatus = programDto.getRowStatus();
            if (rowStatus.equals("C")) {
                iCnt += programMapper.insertProgram(programDto);
            } else if (rowStatus.equals("U")) {
                uCnt += programMapper.updateProgram(programDto);
            } else if (rowStatus.equals("D")) {
//                programMapper.deleteProgramAuthority(data); // 하위 코드 정보는 전체 삭제
//                dCnt += programMapper.deleteProgram(programDto);      // DELETE는 하면 안됨
            }
        }

        Map result = new HashMap();
        result.put("STATUS", "S");
        result.put("ICNT", String.valueOf(iCnt));
        result.put("UCNT", String.valueOf(uCnt));
        result.put("DCNT", String.valueOf(dCnt));
        return result;
    }

    @Override
    public List<ProgramAuthorityDto> searchProgramAuthority(SearchProgramAuthorityDto searchProgramAuthorityDto) {
        return programMapper.selectProgramAuthority(searchProgramAuthorityDto);
    }

    @Override
    public Map saveProgramAuthority(List<ProgramAuthorityDto> programAuthorityDtoList) {
        int iCnt = 0;
        int uCnt = 0;
        int dCnt = 0;
        for (ProgramAuthorityDto programAuthorityDto : programAuthorityDtoList) {
            String rowStatus = programAuthorityDto.getRowStatus();
            if (rowStatus.equals("C")) {
                iCnt += programMapper.insertProgramAuthority(programAuthorityDto);
            } else if (rowStatus.equals("U")) {
                dCnt += programMapper.updateProgramAuthority(programAuthorityDto);
            } else if (rowStatus.equals("D")) {
                dCnt += programMapper.deleteProgramAuthority(programAuthorityDto);
            }
        }
        Map result = new HashMap();
        result.put("STATUS", "S");
        result.put("ICNT", String.valueOf(iCnt));
        result.put("UCNT", String.valueOf(uCnt));
        result.put("DCNT", String.valueOf(dCnt));
        return result;
    }

    @Override
    public Map saveProgramAll(List<ProgramDto> programList, List<ProgramAuthorityDto> programAuthorityList) {
        int iCnt_menu = 0; // 등록한 메뉴 건수
        int iCnt_access = 0; // 등록한 메뉴별 접근권한 건수
        int uCnt_menu = 0; // 수정한 메뉴 건수
        int uCnt_access = 0; // 수정한 메뉴별 접근권한 건수
        int dCnt_menu = 0; // 삭제한 메뉴 건수
        int dCnt_access = 0; // 삭제한 메뉴별 접근권한 건수

        for (ProgramDto programDto : programList) {
            String rowStatusProgram = programDto.getRowStatus();
            if (rowStatusProgram.equals("C")) {
                iCnt_menu += programMapper.insertProgram(programDto);

                for (ProgramAuthorityDto programAuthorityDto : programAuthorityList) {
                    String rowStatusProgramAuthority = programAuthorityDto.getRowStatus();
                    if (rowStatusProgramAuthority.equals("C")) {
                        iCnt_access += programMapper.insertProgramAuthority(programAuthorityDto);
                    }
                }
            } else if (rowStatusProgram.equals("U")) {
                for (ProgramAuthorityDto programAuthorityDto : programAuthorityList) {
                    String rowStatusProgramAuthority = programAuthorityDto.getRowStatus();
                    if (rowStatusProgramAuthority.equals("C")) {
                        iCnt_access += programMapper.insertProgramAuthority(programAuthorityDto);
                    } else if (rowStatusProgramAuthority.equals("U")) {
                        uCnt_access += programMapper.updateProgramAuthority(programAuthorityDto);
                    } else if (rowStatusProgramAuthority.equals("D")) {
                        dCnt_access += programMapper.deleteProgramAuthority(programAuthorityDto);
                    }
                }
                uCnt_menu += programMapper.updateProgram(programDto);
                // 상위 메뉴가 삭제이면 하위메뉴별 접근권한은 모두 삭제
            } else if (rowStatusProgram.equals("D")) {
//                programDao.deleteProgramAuthority(dataProgram); // 하위 코드 정보는 전체 삭제
//                dCnt_menu += programDao.deleteProgram(dataProgram);
            }

        }
        Map result = new HashMap();
        result.put("STATUS", "S");
        result.put("ICNT_MENU", String.valueOf(iCnt_menu));
        result.put("ICNT_ACCESS", String.valueOf(iCnt_access));
        result.put("UCNT_MENU", String.valueOf(uCnt_menu));
        result.put("UCNT_ACCESS", String.valueOf(uCnt_access));
        result.put("DCNT_MENU", String.valueOf(dCnt_menu));
        result.put("DCNT_ACCESS", String.valueOf(dCnt_access));
        return result;
    }

    @Override
    public List<AuthorityDto> searchExcludeProgramAuthority(SearchExcludeProgramAuthorityRequestDto searchExcludeProgramAuthorityRequestDto) {
        return programMapper.selectExcludeProgramAuthority(searchExcludeProgramAuthorityRequestDto);
    }

}
