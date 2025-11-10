package com.kdiwin.kdpp.system.controller;

import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.system.dto.MenuRequest;
import com.kdiwin.kdpp.system.dto.MenuRequest.SaveMenuRequest;
import com.kdiwin.kdpp.system.dto.MenuRequest.SearchMenuRequest;
import com.kdiwin.kdpp.system.service.MenuService;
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
@RequestMapping("/api/system/menu")
public class MenuController {

    private final MenuService menuService;

    /**
     * searchMenu - 조회조건에 따른 메뉴관리 리스트를 조회한다.
     */
    @PostMapping("/searchMenu")
    public @ResponseBody Map<String, Object> searchMenu(@RequestBody SearchMenuRequest searchMenuRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_menu", menuService.selectMenu(searchMenuRequest.getDma_search()));
            result.setStatusMsg(result.STATUS_SUCESS, "메뉴 리스트가 조회되었습니다.");
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "메뉴 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    /**
     * saveMenu - 메뉴관리 리스트를 등록 수정 삭제 한다.
     */
    @PostMapping("/saveMenu")
    public @ResponseBody Map<String, Object> saveMenu(@RequestBody SaveMenuRequest saveMenuRequest) {
        Result result = new Result();
        try {
            Map hash = menuService.saveMenu(saveMenuRequest.getDlt_menu());
            result.setData("dma_result", hash);
            result.setMsg(result.STATUS_SUCESS, "메뉴관리 정보가 저장 되었습니다.", "입력 : " + (String) hash.get("ICNT") + "건, 수정 : " + (String) hash.get("UCNT") + "건, 삭제 : "
                    + (String) hash.get("DCNT") + "건");
        } catch (Exception ex) {
            result.setMsg(result.STATUS_ERROR, "메뉴관리 정보 저장도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }
    
	
	@PostMapping("/getSubMenu")
	public @ResponseBody Map<String, Object> getSubMenu(@RequestBody MenuRequest.GetSubMenuRequest getSubMenuRequest, @AuthenticationPrincipal User user) {
		Result result = new Result();
		try {
            log.debug("/api/system/menu/getSubMenu user =" + user);
//            getSubMenuRequest.getDma_getSubMenu().setMemberId(user.getUsername());
			result.setData("dlt_subMenu", menuService.getSubMenu(getSubMenuRequest.getDma_getSubMenu()));
			result.setMsg(result.STATUS_SUCESS, "게시판그룹 버튼이 조회 되었습니다.");
		} catch (Exception ex) {
			result.setMsg(result.STATUS_ERROR, "게시판그룹 버튼이 조회중 오류가 발생하였습니다.");
		}
		return result.getResult();
	}

}
