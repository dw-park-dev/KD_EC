package com.kdiwin.kdpp.system.controller;

import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.system.dto.PartnerAccountRequest.SaveAccountListRequestListRequest;
import com.kdiwin.kdpp.system.dto.PartnerAccountRequest.GetPartnerAccountListRequest;
import com.kdiwin.kdpp.system.service.PartnerAccountService;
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
@RequestMapping("/api/system/partner")
public class PartnerAccountController {
    private final PartnerAccountService partnerAccountService;

    @PostMapping("/getPartnerAccountList")
    public @ResponseBody Map<String, Object> getPartnerAccountList(@RequestBody GetPartnerAccountListRequest getPartnerAccountListRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_partnerAccountList", partnerAccountService.getPartnerAccountList(getPartnerAccountListRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "대리점계정 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/savePpartnerAccountList")
    public @ResponseBody Map<String, Object> savePpartnerAccountList(@RequestBody SaveAccountListRequestListRequest saveAccountListRequestListRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            Map hash = partnerAccountService.savePartnerAccountList(saveAccountListRequestListRequest.getDlt_partnerAccountList(), user);
            result.setData("dma_result", hash);
            result.setMsg(result.STATUS_SUCESS, "대리점계정 정보가 저장 되었습니다.",
                    "입력 프로그램 건수: " + (String) hash.get("ICNT_MENU") + "건  ::  입력 프로그램 권한 건수: " + (String) hash.get("ICNT_ACCESS")
                            + "건 :: 수정 프로그램 건수: " + (String) hash.get("UCNT_MENU") + "건  ::  수정 프로그램 권한 건수: " + (String) hash.get("UCNT_ACCESS")
                            + "건  ::  삭제 프로그램 건수: " + (String) hash.get("DCNT_MENU") + "건  ::  삭제 프로그램 권한 건수: " + (String) hash.get("DCNT_ACCESS") + "건");
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "대리점계정 정보 저장 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

}
