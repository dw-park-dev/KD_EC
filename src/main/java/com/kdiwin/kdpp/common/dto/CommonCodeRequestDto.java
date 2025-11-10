package com.kdiwin.kdpp.common.dto;

import com.kdiwin.kdpp.domain.dto.*;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

import java.util.List;

public class CommonCodeRequestDto {

	@Data
	public static class ContCommonCodeRequest {
		private ContCommonCodeRequestsDto dma_search;
		private ContCommonCodeRequestsDto dma_dtlSearch;
	}

	@Data
	public static class ContCommonCodeRequestsDto {
		private String bspCd;
		private String cdInd;
	}

	@Data
	public static class SaveContCommonGrpAllRequest {
		private List<ContCommonCodeDto> dlt_commonGrp;
		private List<ContCommonCodeDto> dlt_commonCode;
	}

	@Data
	public static class SaveContCommonGrpListRequest {
		private List<ContCommonCodeDto> dlt_commonGrp;
	}

	@Data
	public static class SaveContCommonCodeListRequest {
		private List<ContCommonCodeDto> dlt_commonCode;
	}
	
	@Data
	public static class SecureGradeRequest {
		private SecureGradeRequestsDto dma_search;
	}
	
	@Data
	public static class SecureGradeRequestsDto {
		private String bspCd;
		private String grad;
		private String cdInd;
		private String useYn;
	}
	
	@Data
	public static class DeptRequest {
		private DeptRequestsDto dma_search;
	}
	
	@Data
	@ToString(callSuper=true)
	@EqualsAndHashCode(callSuper = true)
	public static class DeptRequestsDto extends PageDto{
		private String name;
		private String deptCd;
		private String deptNm;
	}
	
	@Data
	public static class CompanyRequest {
		private CompanyRequestsDto dma_search;
	}
	
	@Data
	@ToString(callSuper=true)
	@EqualsAndHashCode(callSuper = true)
	public static class CompanyRequestsDto extends PageDto{
		private String companyNm;
	}
	
	@Data
	public static class SaveCompanyRequest {
		private List<CompanyDto> dlt_company;
	}
	
	@Data
	public static class FileRequest {
		private FileRequestsDto dma_fileSearch;
	}
	
	@Data
	public static class FileRequestsDto {
		private String clsfct1;
		private String clsfct2;
	    private String clsfct3;
	    private String classType;
	    private String psnr;
		private String floc;
	}

	@Data
	public static class FileDownRequestDto {
		private String fileFolder;
		private String fileSeq;
		private String filePath;
	}

	@Data
	public static class FileNewRequest {
		private FileNewRequestsDto dma_search;
	}

	@Data
	public static class FileNewRequestsDto {
		private String fileSeq;
		private String dataSeq;
		private String fileGrpSeq;
		private String fileStoredPath;
		private String storedFileNm;
		private String originFileNm;
		private String fileSize;
	}
	
	@Data
	public static class SaveFileRequest {
		private List<FileDto> dlt_file;
	}

	@Data
	public static class NextSnRequestDTO {
		private String bspCd;
		private String cdInd;
		private String snInd;
	}

	@Data
	public static class NoticeRequest {
		private NoticeRequestsDto dma_search;
	}

	@Data
	@ToString(callSuper=true)
	@EqualsAndHashCode(callSuper = true)
	public static class NoticeRequestsDto extends PageDto {
		private String boardType;
		private String boardRegDate;
		private String boardFromDate;

		private String boardIdx;
	}

	@Data
	public static class SaveNoticeRequest {
		private NoticeDto dma_notice;
	}

	@Data
	public static class ConPartnerRequest {
		private ContPartnerRequestsDto dma_search;
	}

	@Data
	@ToString(callSuper=true)
	@EqualsAndHashCode(callSuper = true)
	public static class ContPartnerRequestsDto extends PageDto{
		private String partnerId;
		private String partnerNm;
		private String partnerClass;
		private String partnerKdGrp;
		private String partnerVkGrp;
	}

	@Data
	public static class SaveConPartnerRequest {
		private List<ContPartnerDto> dlt_partner;
	}

}
