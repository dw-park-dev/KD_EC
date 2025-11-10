package com.kdiwin.kdpp.system.service;

import com.kdiwin.kdpp.domain.dto.MenuDto;
import com.kdiwin.kdpp.system.dto.SubMenuDto;
import com.kdiwin.kdpp.system.dto.MenuRequest;
import com.kdiwin.kdpp.system.dto.MenuRequest.SearchMenuRequestDto;

import java.util.List;
import java.util.Map;

public interface MenuService {
    List<MenuDto> selectMenu(SearchMenuRequestDto searchMenuRequestDto);

    Map saveMenu(List<MenuDto> dltMenu);

    List<SubMenuDto> getSubMenu(MenuRequest.GetSubMenuRequestDto getSubMenuRequestDto);
}
