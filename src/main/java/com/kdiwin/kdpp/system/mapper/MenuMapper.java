package com.kdiwin.kdpp.system.mapper;

import com.kdiwin.kdpp.domain.dto.MenuDto;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.system.dto.SubMenuDto;
import com.kdiwin.kdpp.system.dto.MenuRequest;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface MenuMapper {
    List<MenuDto> selectMenu(MenuRequest.SearchMenuRequestDto searchMenuRequestDto);

    int insertMenu(MenuDto menuDto);

    int updateMenu(MenuDto menuDto);

    // 3-뎁스 하위 메뉴 조회
    List<SubMenuDto> selectSubMenuList(MenuRequest.GetSubMenuRequestDto getSubMenuRequestDto);

    List selectMenuList(User user);
}
