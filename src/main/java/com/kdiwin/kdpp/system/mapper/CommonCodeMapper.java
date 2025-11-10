package com.kdiwin.kdpp.system.mapper;

import com.kdiwin.kdpp.domain.dto.CommonCodeDto;
import com.kdiwin.kdpp.domain.dto.CommonGroupDto;
import com.kdiwin.kdpp.system.dto.CommonCodeRequest.CommonCodeRequestDto;
import com.kdiwin.kdpp.system.dto.CommonCodeRequest.CommonGroupRequestDto;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface CommonCodeMapper {
    List<CommonGroupDto> selectCommonSearchItemList();

    List<CommonGroupDto> selectCommonGroupList(CommonGroupRequestDto commonGroupRequestDto);

    List<CommonCodeDto> selectCommonCodeList(CommonCodeRequestDto commonCodeRequestDto);

    int insertCommonGroup(CommonGroupDto commonGroup);

    int saveCommonGroup(CommonGroupDto commonGroup);

    int deleteCommonGroup(CommonGroupDto commonGroup);

    void deleteCommonCodeAll(CommonGroupDto commonGroup);



    int insertCommonGrp(CommonGroupDto commonGroup);

    int deleteCommonGrp(CommonGroupDto commonGroup);

    int insertCommonCode(CommonCodeDto commonCode);

    int updateCommonCode(CommonCodeDto commonCode);

    int deleteCommonCode(CommonCodeDto commonCode);


}
