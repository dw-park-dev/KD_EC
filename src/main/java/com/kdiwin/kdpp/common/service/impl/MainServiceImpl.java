package com.kdiwin.kdpp.common.service.impl;

import com.kdiwin.kdpp.common.mapper.ReleaseMapper;
import com.kdiwin.kdpp.common.service.MainService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class MainServiceImpl implements MainService {

    private final ReleaseMapper releaseMapper;

    @Override
    public Map selectReleasetTotalCnt() {
        return releaseMapper.selectReleasetTotalCnt();
    }

    @Override
    public List selectRelease(Map param) {
        List rs = null;
        String selectType = (String) param.get("selectType");

        if ("S".equals(selectType)) {
            rs = releaseMapper.selectReleaseForSummary(param);
        }
        return rs;
    }
}
