package com.kdiwin.kdpp.system.controller;

import com.kdiwin.kdpp.system.dto.ProgramRequest.SearchExcludeProgramAuthorityRequest;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SaveProgramAllRequest;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SaveProgramAuthorityRequest;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SearchProgramAuthorityRequest;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SaveProgramRequest;
import com.kdiwin.kdpp.system.dto.ProgramRequest.SearchProgramRequest;
import com.kdiwin.kdpp.system.service.ProgramService;
import com.kdiwin.kdpp.util.Result;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.Map;

@Slf4j
@Controller
@RequiredArgsConstructor
@RequestMapping("/api/system/program")
public class ProgramController {

    private final ProgramService programService;

    /**
     * searchProgram - 조회조건에 따른 프로그램관리 리스트를 조회한다.
     */
    @PostMapping("/searchProgram")
    public @ResponseBody Map<String, Object> searchProgram(@RequestBody SearchProgramRequest searchProgramRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_program", programService.searchProgram(searchProgramRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "프로그램 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    /**
     * saveProgram - 프로그램관리 리스트를 등록 수정 삭제 한다.
     */
    @PostMapping("/saveProgram")
    public @ResponseBody Map<String, Object> saveProgram(@RequestBody SaveProgramRequest saveProgramRequest) {
        log.debug("saveProgramRequest = {}", saveProgramRequest);
        Result result = new Result();
        try {
            Map hash = programService.saveProgram(saveProgramRequest.getDlt_program());
            result.setData("dma_result", hash);
            result.setMsg(result.STATUS_SUCESS, "프로그램관리 정보가 저장 되었습니다.", "입력 : " + (String) hash.get("ICNT") + "건, 수정 : " + (String) hash.get("UCNT") + "건, 삭제 : "
                    + (String) hash.get("DCNT") + "건");
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "프로그램관리 정보 저장도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    /**
     * saveProgram - 프로그램관리 리스트를 등록 수정 삭제 한다.     *
     * @param {} dlt_program ( 상태인( C,U,D ) 프로그램 리스트 ), dlt_programAuthority ( 상태인( C,U,D ) 프로그램별 권한 리스트 )
     * @returns mv dlt_result ( 입력,수정,삭제된 건수 및 상태 ), dlt_program ( 프로그램관리 리스트 ) author InswaveSystems
     */
    @PostMapping("/saveProgramAll")
    public @ResponseBody Map<String, Object> saveProgramAll(@RequestBody SaveProgramAllRequest saveProgramAllRequest) {
        log.debug("saveProgramAllRequest = {}", saveProgramAllRequest);
        Result result = new Result();
        try {
            Map hash = programService.saveProgramAll(saveProgramAllRequest.getDlt_program(), saveProgramAllRequest.getDlt_programAuthority());
            result.setData("dma_result_All", hash);
            result.setMsg(result.STATUS_SUCESS, "프로그램 별 권한 정보가 저장 되었습니다.",
                    "입력 프로그램 건수: " + (String) hash.get("ICNT_MENU") + "건  ::  입력 프로그램 권한 건수: " + (String) hash.get("ICNT_ACCESS")
                            + "건 :: 수정 프로그램 건수: " + (String) hash.get("UCNT_MENU") + "건  ::  수정 프로그램 권한 건수: " + (String) hash.get("UCNT_ACCESS")
                            + "건  ::  삭제 프로그램 건수: " + (String) hash.get("DCNT_MENU") + "건  ::  삭제 프로그램 권한 건수: " + (String) hash.get("DCNT_ACCESS") + "건");
        } catch (Exception ex) {
            result.setMsg(result.STATUS_ERROR, "권한 및 권한별 사원정보 삭제도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    /**
     * searchProgramAuthority - 조회조건에 따른 프로그램별 접근 프로그램 리스트를 조회한다.     *
     * @param {} dma_program ( 프로그램관리 리스트 )
     * @return mv dlt_programAuthority ( 프로그램별 권한 리스트 )
     */
    @PostMapping("/searchProgramAuthority")
    public @ResponseBody Map<String, Object> searchProgramAuthority(@RequestBody SearchProgramAuthorityRequest searchProgramAuthorityRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_programAuthority", programService.searchProgramAuthority(searchProgramAuthorityRequest.getDma_program()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "프로그램별 권한 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    /**
     * saveProgramAuthority - 프로그램별 접근 프로그램 리스트를 등록 수정 삭제 한다.
     * @param {} dlt_programAuthority ( 프로그램관리 상태인( C,U,D ) 리스트 ), dma_program { MENU_CD:"프로그램코드" }
     * @returns mv dlt_result ( 입력,수정,삭제된 건수 및 상태 ), dlt_programAuthority ( 프로그램별 접근 프로그램 리스트 )
     */
    @PostMapping("/saveProgramAuthority")
    public @ResponseBody Map<String, Object> saveProgramAuthority(@RequestBody SaveProgramAuthorityRequest saveProgramAuthorityRequest) {
        Result result = new Result();
        try {
            Map hash = programService.saveProgramAuthority(saveProgramAuthorityRequest.getDlt_programAuthority());
            result.setData("dma_result", hash);
            result.setMsg(result.STATUS_SUCESS, "프로그램별 권한 리스트가 저장 되었습니다.",
                    "입력 : " + (String) hash.get("ICNT") + "건, 수정 : " + (String) hash.get("UCNT") + "건, 삭제 : " + (String) hash.get("DCNT") + "건");
        } catch (Exception ex) {
            result.setMsg(result.STATUS_ERROR, "프로그램별 권한 리스트 저장도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    /**
     * selectExcludeProgramAuthority - 조회조건에 따른 프로그램별 접근 프로그램 등록 리스트를 조회한다.
     */
    @PostMapping("/searchExcludeProgramAuthority")
    public @ResponseBody Map<String, Object> searchExcludeProgramAuthority(@RequestBody SearchExcludeProgramAuthorityRequest searchExcludeProgramAuthorityRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_programAuthority", programService.searchExcludeProgramAuthority(searchExcludeProgramAuthorityRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "프로그램별 권한 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }
}
