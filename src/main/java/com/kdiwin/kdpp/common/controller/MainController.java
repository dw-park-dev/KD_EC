package com.kdiwin.kdpp.common.controller;

import com.kdiwin.kdpp.common.service.CommonService;
import com.kdiwin.kdpp.common.service.MainService;
import com.kdiwin.kdpp.domain.dto.VkburDto;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.util.Result;
import com.kdiwin.kdpp.util.UserInfo;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Controller
@RequiredArgsConstructor
public class MainController {

    private final CommonService commonService;
    private final MainService mainService;

    @PostMapping("/api/main/init")
    public @ResponseBody Map<String, Object> getInitMainInfo(@AuthenticationPrincipal User user) {
        Result result = new Result();
        Map memberParam = null;
        Map setInfo = null;
        List menuList = null;
        Map defInfo = null;

        try {
            defInfo = new HashMap();
            defInfo.put("MEMBER_ID", user.getUsername());
            defInfo.put("MEMBER_NM", user.getMemberNm());
            defInfo.put("PARTNER_NM", user.getPartnerNm());
            defInfo.put("PARTNER_CD", user.getPartnerCd());
            defInfo.put("DEPT_CD", user.getDeptCd());
            defInfo.put("DEPT_NM", user.getDeptNm());
            defInfo.put("COMPANY_ID", user.getCompanyId());
            defInfo.put("COMPANY_NM", user.getCompanyNm());
            defInfo.put("KD_EMP_YN", user.getKdEmpYn());
            defInfo.put("LOGIN_TYPE", user.getLoginType());
            defInfo.put("AUTHORITIES", user.getAuthoritiesStr());

            defInfo.put("ADMIN_YN", "Y");

            result.setData("dlt_menu", commonService.selectMenuList(user));
            result.setData("dma_defInfo", defInfo);
            result.setData("dlt_programAuthority", commonService.selectProgramAuthorityList(user));
            result.setStatusMsg(result.STATUS_SUCESS, "메뉴정보가 조회 되었습니다.");
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "");
        }

        return result.getResult();
    }
}
