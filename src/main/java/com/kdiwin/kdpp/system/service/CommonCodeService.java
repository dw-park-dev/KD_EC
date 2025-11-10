package com.kdiwin.kdpp.system.service;

import com.kdiwin.kdpp.domain.dto.CommonCodeDto;
import com.kdiwin.kdpp.domain.dto.CommonGroupDto;
import com.kdiwin.kdpp.system.dto.CommonCodeRequest.CommonCodeRequestDto;
import com.kdiwin.kdpp.system.dto.CommonCodeRequest.CommonGroupRequestDto;

import java.util.List;
import java.util.Map;

public interface CommonCodeService {
    List<CommonGroupDto> getCommonSearchItemList();

    List<CommonGroupDto> getCommonGroupList(CommonGroupRequestDto commonGroupRequestDto);

    List<CommonCodeDto> getCommonCodeList(CommonCodeRequestDto dmaCommonGrp);

    Map saveCodeGrpListAll(List<CommonGroupDto> dltCommonGrpList, List<CommonCodeDto> dltCommonCodeList);

    Map saveCommonGrpList(List<CommonGroupDto> dltCommonGrpList);

    Map saveCommonCodeList(List<CommonCodeDto> dltCommonCode);


}
