package com.kdiwin.kdpp.system.service.impl;

import com.kdiwin.kdpp.domain.dto.MenuDto;
import com.kdiwin.kdpp.system.dto.SubMenuDto;
import com.kdiwin.kdpp.system.dto.MenuRequest;
import com.kdiwin.kdpp.system.dto.MenuRequest.SearchMenuRequestDto;
import com.kdiwin.kdpp.system.mapper.MenuMapper;
import com.kdiwin.kdpp.system.service.MenuService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class MenuServiceImpl implements MenuService {

    private final MenuMapper menuMapper;


    @Override
    public List<MenuDto> selectMenu(SearchMenuRequestDto searchMenuRequestDto) {
        return menuMapper.selectMenu(searchMenuRequestDto);
    }

    @Override
    public Map saveMenu(List<MenuDto> menuDtoList) {
        int iCnt = 0;
        int uCnt = 0;
        int dCnt = 0;

        for (MenuDto menuDto : menuDtoList) {
            String rowStatus = menuDto.getRowStatus();
            if (rowStatus.equals("C")) {
                iCnt += menuMapper.insertMenu(menuDto);
            } else if (rowStatus.equals("U")) {
                uCnt += menuMapper.updateMenu(menuDto);
            } else if (rowStatus.equals("D")) {
//                dCnt += menuMapper.deleteMenu(menuDto);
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
    public List<SubMenuDto> getSubMenu(MenuRequest.GetSubMenuRequestDto getSubMenuRequestDto) {
        log.debug("getSubMenuRequestDto: {}", getSubMenuRequestDto);
        return menuMapper.selectSubMenuList(getSubMenuRequestDto);
    }
}
