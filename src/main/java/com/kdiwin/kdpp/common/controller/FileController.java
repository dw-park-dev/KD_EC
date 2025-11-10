package com.kdiwin.kdpp.common.controller;

import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.FileRequest;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.SaveFileRequest;
import com.kdiwin.kdpp.common.service.FileService;
import com.kdiwin.kdpp.domain.dto.FileDto;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.util.FileUtil;
import com.kdiwin.kdpp.util.Result;

import lombok.RequiredArgsConstructor;

import org.apache.tomcat.jni.FileInfo;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import lombok.extern.slf4j.Slf4j;
import websquare.WebSquareConfig;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Controller
@RequiredArgsConstructor
@RequestMapping("/api/file")
public class FileController {
	
	private final FileService fileService;

	@PostMapping("/getFileList")
	@ResponseBody
    public Map<String, Object> getFileList(@RequestBody FileRequest fileRequest, @AuthenticationPrincipal User user ) {
        Result result = new Result();
        try {
            result.setData("dlt_file", fileService.getFileList(fileRequest.getDma_fileSearch()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "파일 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveFileList")
    @ResponseBody
	public Map<String, Object> saveFileList(@RequestBody SaveFileRequest saveFileRequest, @AuthenticationPrincipal User user) {
    	
		Result result = new Result();
		try {
			
			if (saveFileRequest == null) {
				return result.getResult();
			}

            result.setData("result", fileService.saveFileList(saveFileRequest.getDlt_file()));
			result.setMsg(result.STATUS_SUCESS);
		} catch (Exception ex) {
			ex.printStackTrace();
			result.setMsg(result.STATUS_ERROR, "파일 저장 도중 오류가 발생하였습니다.");
		}
		return result.getResult();
	}

    @PostMapping("/saveBidFileList")
    @ResponseBody
	public Map<String, Object> saveBidFileList(@RequestBody SaveFileRequest saveFileRequest, @AuthenticationPrincipal User user) {
		Result result = new Result();
		try {
			if (saveFileRequest == null) {
				return result.getResult();
			}
            result.setData("result", fileService.saveBidFileList(saveFileRequest.getDlt_file()));
			result.setMsg(result.STATUS_SUCESS);
		} catch (Exception ex) {
			ex.printStackTrace();
			result.setMsg(result.STATUS_ERROR, "입찰 파일 저장 도중 오류가 발생하였습니다.");
		}
		return result.getResult();
	}

	// 파일 다운로드
	@GetMapping(value = "/download")
	public void downloadFile(HttpServletResponse response, HttpServletRequest request,
							 @RequestParam("fileName") String fileName,
							 @RequestParam("filePath") String filePath) throws Exception {


        String fileFullPath = null;
        try {
            // 1. 파일 정보 조회
            FileDto fileInfo = fileService.getFileInfo(filePath);

            if (fileInfo == null) {
                throw new FileNotFoundException("파일 정보를 찾을 수 없습니다.");
            }

            String uploadBaseDir = WebSquareConfig.getInstance().getUpladBaseDir(); // 파일저장 경로
            fileFullPath = uploadBaseDir + File.separator + filePath;

            // 3. 파일 존재 여부 확인
            File file = new File(fileFullPath);
            if (!file.exists() || !file.isFile()) {
                throw new FileNotFoundException("파일이 존재하지 않습니다: " + fileFullPath);
            }

            // 4. 보안 검증
            String canonicalPath = file.getCanonicalPath();
            String basePath = new File(uploadBaseDir).getCanonicalPath();
            if (!canonicalPath.startsWith(basePath)) {
                throw new SecurityException("잘못된 파일 경로입니다.");
            }

        } catch (FileNotFoundException e) {
            sendErrorResponse(response, "파일을 찾을 수 없습니다: " + e.getMessage());
        } catch (SecurityException e) {
            sendErrorResponse(response, "접근이 거부되었습니다.");
        } catch (Exception e) {
            sendErrorResponse(response, "파일 다운로드 중 오류가 발생했습니다: " + e.getMessage());
        }

        // 5. 파일 다운로드 실행
        FileUtil.downloadFile(response, request, fileName, fileFullPath);

    }

	// 에러 응답 처리
	private void sendErrorResponse(HttpServletResponse response, String message) throws IOException {
		response.setStatus(HttpServletResponse.SC_NOT_FOUND);
		response.setContentType("text/html; charset=UTF-8");
		response.getWriter().write(
				"<html><head><title>파일 다운로드 오류</title></head>" +
						"<body><h3>오류</h3><p>" + message + "</p></body></html>"
		);
	}
}
