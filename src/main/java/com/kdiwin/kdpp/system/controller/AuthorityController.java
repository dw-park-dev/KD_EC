package com.kdiwin.kdpp.system.controller;

import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.system.annotation.SystemLog;
import com.kdiwin.kdpp.system.constant.SystemLogActionType;
import com.kdiwin.kdpp.system.dto.AuthorityRequest.SaveAuthotiryAllRequest;
import com.kdiwin.kdpp.system.dto.AuthorityRequest.SaveAuthorityMemberRequest;
import com.kdiwin.kdpp.system.dto.AuthorityRequest.SaveAuthorityRequest;
import com.kdiwin.kdpp.system.dto.AuthorityRequest.GetExcludeAuthorityMemberRequest;
import com.kdiwin.kdpp.system.dto.AuthorityRequest.GetAuthorityMemberRequest;
import com.kdiwin.kdpp.system.dto.AuthorityRequest.GetAuthorityRequest;
import com.kdiwin.kdpp.system.service.AuthorityService;
import com.kdiwin.kdpp.util.Result;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.Map;

@Slf4j
@Controller
@RequiredArgsConstructor
@RequestMapping("/api/system/authority")
public class AuthorityController {

    private final AuthorityService authorityService;

    /**
     * 권한 아이템 리스트를 조회한다.
     */
    @PostMapping("/getAuthoritySearchItem")
    public @ResponseBody Map<String, Object> getAuthoritySearchItem() {
        Result result = new Result();
        try {
            result.setData("dlt_authoritySearchItem", authorityService.getAuthoritySearchItem());
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            result.setMsg(result.STATUS_ERROR, "권한 아이템 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    /**
     * 조건에 따라 권한 리스트를 조회한다.
     */
    @PostMapping("/getAuthorityList")
    public @ResponseBody Map<String, Object> getAuthorityList(@RequestBody GetAuthorityRequest getAuthorityRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_authority", authorityService.getAuthorityList(getAuthorityRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "권한 리스트를 가져오는 도중 오류가 발생하였습니다,");
        }
        return result.getResult();
    }


    /**
     * 권한이 부여된 사용자 정보 목록을 가져온다.
     */
    @PostMapping("/getAuthorityMemberList")
    public @ResponseBody Map<String, Object> getAuthorityMemberList(@RequestBody GetAuthorityMemberRequest getAuthorityMemberRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_authorityMember", authorityService.getAuthorityMemberList(getAuthorityMemberRequest.getDma_authority()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "권한이 부여된 사용자 정보를 가져오는 도중 오류가 발생하였습니다,");
        }
        return result.getResult();
    }

    /**
     * 권한이 부여되지 않은 사용자 리스트 조회
     */
    @PostMapping("/getExcludeAuthorityMemberList")
    public @ResponseBody Map<String, Object> getExcludeAuthorityMemberList(@RequestBody GetExcludeAuthorityMemberRequest getAuthorityMemberRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_member", authorityService.getExcludeAuthorityMemberList(getAuthorityMemberRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "권한이 부여되지 않은 사용자 리스트 조회중 오류가 발생하였습니다,");
        }
        return result.getResult();
    }

    /**
     * 권한리스트를 등록 수정 삭제 한다.
     */
    @SystemLog(actionType = SystemLogActionType.AUTH_SAVE)
    @PostMapping("/saveAuthority")
    public @ResponseBody Map<String, Object> saveAuthority(@RequestBody SaveAuthorityRequest saveAuthorityRequest) {
        Result result = new Result();
        try {
            Map hash = authorityService.saveAuthority(saveAuthorityRequest.getDlt_authority());
            result.setData("dma_result", hash);
            result.setMsg(result.STATUS_SUCESS, "권한이 저장 되었습니다.");
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "권한 저장도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    /**
     * 권한별 등록사원 리스트를 등록 수정 삭제 한다.
     */
    @PostMapping("/saveAuthorityMember")
    public @ResponseBody Map<String, Object> saveAuthorityMember(@RequestBody SaveAuthorityMemberRequest saveAuthorityMemberRequest, @AuthenticationPrincipal User user) {
        System.out.println("user user ="+user);
        Result result = new Result();
        try {
            Map hash = authorityService.saveAuthorityMember(saveAuthorityMemberRequest.getDlt_authorityMember(), user);
            result.setData("dma_result", hash);
            result.setMsg(result.STATUS_SUCESS, "권한 사용자가 저장 되었습니다.");
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "권한 사용자 저장도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveAuthorityAll")
    public @ResponseBody Map<String, Object> saveAuthorityAll(@RequestBody SaveAuthotiryAllRequest saveAuthotiryAllRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            Map hash = authorityService.saveAuthorityAll(saveAuthotiryAllRequest.getDlt_authority(), saveAuthotiryAllRequest.getDlt_authorityMember(), user);
            result.setData("dma_result", hash);
            result.setMsg(result.STATUS_SUCESS, "권한 및 권한별 사원정보 정보가 저장 되었습니다.");
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "권한 및 권한별 사원정보 삭제도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }


}
