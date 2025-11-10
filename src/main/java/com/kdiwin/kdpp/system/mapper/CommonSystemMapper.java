package com.kdiwin.kdpp.system.mapper;

import com.kdiwin.kdpp.system.dto.CommonSystemRequest;
import com.kdiwin.kdpp.system.dto.CommonSystemPartnerDto;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface CommonSystemMapper {
    List<CommonSystemPartnerDto> selectPartnerList(CommonSystemRequest.GetPartnerListRequestDto getPartnerListRequestDto);
}
