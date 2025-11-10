package com.kdiwin.kdpp.system.service.impl;

import com.kdiwin.kdpp.system.dto.CommonSystemRequest;
import com.kdiwin.kdpp.system.dto.CommonSystemPartnerDto;
import com.kdiwin.kdpp.system.mapper.CommonSystemMapper;
import com.kdiwin.kdpp.system.service.CommonSystemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CommonSystemServiceImpl implements CommonSystemService {

    private final CommonSystemMapper commonSystemMapper;

    @Override
    public List<CommonSystemPartnerDto> getPartnerList(CommonSystemRequest.GetPartnerListRequestDto getPartnerListRequestDto) {
        return commonSystemMapper.selectPartnerList(getPartnerListRequestDto);
    }
}
