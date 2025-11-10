package com.kdiwin.kdpp.common.mapper;

import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface MessageMapper {
    List<Map> selectAllMessage(Map param);
	/* commitTest jw */
    /* commitTest2 jw */
}
