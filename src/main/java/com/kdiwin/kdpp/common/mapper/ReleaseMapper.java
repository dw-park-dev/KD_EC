package com.kdiwin.kdpp.common.mapper;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface ReleaseMapper {
    public Map selectReleasetTotalCnt();

    public List selectReleaseForSummary(Map param);

}
