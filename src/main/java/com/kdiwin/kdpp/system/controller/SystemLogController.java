package com.kdiwin.kdpp.system.controller;

import com.kdiwin.kdpp.system.dto.SystemLogRequest.GetPersonalInfoDelLogListRequest;
import com.kdiwin.kdpp.system.dto.SystemLogRequest.GetPartnerMngLogListRequest;
import com.kdiwin.kdpp.system.dto.SystemLogRequest.GetAuthChangeLogRequest;
import com.kdiwin.kdpp.system.dto.SystemLogRequest.GetSystemLogRequest;
import com.kdiwin.kdpp.system.dto.SystemLogRequest.GetImpersonationLogRequest;
import com.kdiwin.kdpp.system.service.SystemLogService;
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
@RequestMapping("/api/system/log")
public class SystemLogController {

    private final SystemLogService systemLogService;

    @PostMapping("/getImpersonationLogList")
    public @ResponseBody Map<String, Object> getImpersonationLogList(@RequestBody GetImpersonationLogRequest getImpersonationLogRequest) {
        Result result = new Result();
        try {
            result.setData("dma_totalCnt", systemLogService.getImpersonationLogCount(getImpersonationLogRequest.getDma_search()));
            result.setData("dlt_impersonationLog", systemLogService.getImpersonationLogList(getImpersonationLogRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "대행처리 로그인/복구 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }


    @PostMapping("/getActionTypeSearchItem")
    public @ResponseBody Map<String, Object> getActionTypeSearchItem() {
        Result result = new Result();
        try {
            result.setData("dlt_systemActionType", systemLogService.getActionTypeSearchItem());
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            result.setMsg(result.STATUS_ERROR, "시스템 로그 액션 유형 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        System.out.println( "getActionTypeSearchItem result = " + result.getResult() );
        return result.getResult();
    }

    @PostMapping("/getSystemLogList")
    public @ResponseBody Map<String, Object> getSystemLogList(@RequestBody GetSystemLogRequest getSystemLogRequest) {
        Result result = new Result();
        try {
            result.setData("dma_totalCnt", systemLogService.getSystemLogListCount(getSystemLogRequest.getDma_search()));
            result.setData("dlt_systemLog", systemLogService.getSystemLogList(getSystemLogRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "시스템 로그 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getAuthChangeLogList")
    public @ResponseBody Map<String, Object> getAuthChangeLogList(@RequestBody GetAuthChangeLogRequest getAuthChangeLogRequest) {
        Result result = new Result();
        try {
//            result.setData("dma_totalCnt", systemLogService.getImpersonationLogCount(getAuthChangeLogRequest.getDma_search()));
            result.setData("dlt_authChangeLog", systemLogService.getAuthChangeLogList(getAuthChangeLogRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "권한변경 로그 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getPartnerMngLogList")
    public @ResponseBody Map<String, Object> getPartnerMngLogList(@RequestBody GetPartnerMngLogListRequest getPartnerMngLogListRequest) {
        Result result = new Result();
        try {
            result.setData("dma_totalCnt", systemLogService.getPartnerMngLogListCount(getPartnerMngLogListRequest.getDma_search()));
            result.setData("dlt_partnerMngLog", systemLogService.getPartnerMngLogList(getPartnerMngLogListRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "권한변경 로그 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    /**
     * 개인정보파기 로그 조회
     */
    @PostMapping("/getPersonalInfoDelLogList")
    public @ResponseBody Map<String, Object> getPersonalInfoDelLogList(@RequestBody GetPersonalInfoDelLogListRequest getPersonalInfoDelLogListRequest) {
        Result result = new Result();
        try {
            result.setData("dma_totalCnt", systemLogService.getPersonalInfoDelLogListCount(getPersonalInfoDelLogListRequest.getDma_search()));
            result.setData("dlt_personalInfoDelLog", systemLogService.getPersonalInfoDelLogList(getPersonalInfoDelLogListRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "개인정보파기 로그 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

}
