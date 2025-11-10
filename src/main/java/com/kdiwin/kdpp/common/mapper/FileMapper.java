package com.kdiwin.kdpp.common.mapper;

import org.apache.ibatis.annotations.Mapper;

import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.FileRequestsDto;
import com.kdiwin.kdpp.domain.dto.FileDto;

import java.util.List;
import java.util.Map;

@Mapper
public interface FileMapper {

    List<FileDto> selectFileList(FileRequestsDto fileRequestsDto);

    FileDto selectFileInfo(String floc);
    
    int insertFile(FileDto fileDto);
    
    int updateFile(FileDto fileDto);

    int deleteFile(FileDto fileDto);

    FileDto selectBidFileInfo(String floc);

    int insertBidFile(FileDto fileDto);

    int updateBidFile(FileDto fileDto);

    int deleteBidFile(FileDto fileDto);

    void mergeFile(FileDto fileDto);

    List<Map> selectFileByFileGrp(Map param);

    Map selectFileByFileGrpTotalCnt(Map param);
}
