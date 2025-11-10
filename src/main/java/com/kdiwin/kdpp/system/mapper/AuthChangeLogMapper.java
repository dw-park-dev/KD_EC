package com.kdiwin.kdpp.system.mapper;

import com.kdiwin.kdpp.system.dto.AuthChangeLogDto;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface AuthChangeLogMapper {
    void insertAuthChangeLog(AuthChangeLogDto authChangeLogDto);
}
