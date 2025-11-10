package com.kdiwin.kdpp.common.service;

import java.util.List;
import java.util.Map;

import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.FileRequestsDto;
import com.kdiwin.kdpp.domain.dto.FileDto;

public interface FileService {
    
    List<FileDto> getFileList(FileRequestsDto dma_fileSearch);

    FileDto getFileInfo(String floc);
    
    Map saveFileList (List<FileDto> dlt_file);

    Map saveBidFileList (List<FileDto> dlt_file);

}
