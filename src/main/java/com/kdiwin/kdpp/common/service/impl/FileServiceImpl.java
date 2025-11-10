package com.kdiwin.kdpp.common.service.impl;

import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.FileRequestsDto;
import com.kdiwin.kdpp.common.mapper.FileMapper;
import com.kdiwin.kdpp.common.service.FileService;
import com.kdiwin.kdpp.domain.dto.FileDto;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class FileServiceImpl implements FileService {

    private final FileMapper fileMapper;

	@Override
	public List<FileDto> getFileList(FileRequestsDto dma_fileSearch) {
		return fileMapper.selectFileList(dma_fileSearch);
	}

	@Override
	public FileDto getFileInfo(String floc) {
		String[] parts = floc.split("/");
		if ("BID".equals(parts[1])) { // 입찰의 경우
			return fileMapper.selectBidFileInfo(floc);
		}
		return fileMapper.selectFileInfo(floc);
	}

	@Override
	@Transactional
	public Map saveFileList(List<FileDto> fileList) {
		log.info("파일 저장 호출 : {}", fileList);
		int cnt = 0;
		List<FileDto> savedFiles = new ArrayList<>();

		for (FileDto file : fileList) {
			String rowStatus = file.getRowStatus();
			if (rowStatus.equals("C")) {
				cnt += fileMapper.insertFile(file);
				savedFiles.add(file);
				log.info("파일 저장 : {}", savedFiles);
			} else if (rowStatus.equals("D")) {
				cnt += fileMapper.deleteFile(file);
				savedFiles.add(file);
				log.info("파일 삭제 : {}", savedFiles);
			} else if (rowStatus.equals("U")) {
				cnt += fileMapper.updateFile(file);
				savedFiles.add(file);
				log.info("파일 수정 : {}", savedFiles);
			}
		}

		Map result = new HashMap<>();
		result.put("STATUS", "S");
		result.put("CNT", String.valueOf(cnt));
		result.put("fileList", savedFiles); // 저장된 파일 목록 추가
		
		return result;
	}


	@Override
	public Map saveBidFileList(List<FileDto> fileList) {
		int cnt = 0;
		List<FileDto> savedFiles = new ArrayList<>();

		for (FileDto file : fileList) {
			String rowStatus = file.getRowStatus();
			if (rowStatus.equals("C")) {
				cnt += fileMapper.insertBidFile(file);
				savedFiles.add(file);
			} else if (rowStatus.equals("U")) {
				cnt += fileMapper.updateBidFile(file);
				savedFiles.add(file);
			} else if (rowStatus.equals("E") || rowStatus.equals("D")) {
				cnt += fileMapper.deleteBidFile(file);
			}
		}

		Map result = new HashMap<>();
		result.put("STATUS", "S");
		result.put("CNT", String.valueOf(cnt));
		result.put("fileList", savedFiles); // 저장된 파일 목록 추가

		return result;
	}


}
