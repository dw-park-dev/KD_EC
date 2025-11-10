package com.kdiwin.kdpp.common.service;

import java.util.List;
import java.util.Map;

import com.kdiwin.kdpp.bidding.dto.BidMstDto;
import com.kdiwin.kdpp.bidding.dto.BidRequest;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.CompanyRequestsDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.ContCommonCodeRequestsDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.ContPartnerRequestsDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.DeptRequestsDto;
import com.kdiwin.kdpp.common.dto.MemberRequestDto;
import com.kdiwin.kdpp.common.dto.VkuRequest.VkuSearchRequestDto;
import com.kdiwin.kdpp.contract.dto.ContractRequest;
import com.kdiwin.kdpp.domain.dto.*;
import com.kdiwin.kdpp.login.dto.User;
import org.aspectj.weaver.ast.Not;

public interface CommonService {

    // 사용자별 메뉴 리스트 조회 (로그인 사용자에게 권한이 있는 메뉴만 조회함)
    public abstract List selectMenuList(User user);

    // 사용자별 프로그램 권한 리스트 조회 (로그인 사용자에게 권한이 있는 프로그램 권한만 조회함)
    public abstract List selectProgramAuthorityList(User user);

    
    // 전자계약 Start
    List<NoticeDto> getTop11Notice(CommonCodeRequestDto.NoticeRequestsDto dma_search);
    List<ContractDto> getContMyDocs(ContractRequest.MainContractRequestDto dma_search);
    List<BidMstDto> getBidMyDocs(BidRequest.MainBidRequestDto dma_search);

    // 운영코드관리
    List<ContCommonCodeDto> getCodeGrpList(ContCommonCodeRequestsDto dma_search);
    List<ContCommonCodeDto> getCommonGroupList(ContCommonCodeRequestsDto dma_search);
    List<ContCommonCodeDto> getContCommonCodeList(ContCommonCodeRequestsDto dma_search);
    Map saveCommonGrpList (List<ContCommonCodeDto> contCommonCodeDto);
    Map saveCommonGrpCodeList (List<ContCommonCodeDto> contCommonCodeDto);
    
    // 사용자관리
    Map getUserCnt(DeptRequestsDto deptRequestsDto);
    List<EmployeeDto> getUserList(DeptRequestsDto deptRequestsDto);
    List<DeptDto> getDeptList(DeptRequestsDto deptRequestsDto);
    Map saveUserList(List<EmployeeDto> employeeList);
    List<EmployeeDto> getUserListForExcel(DeptRequestsDto deptRequestsDto);

    // 회사관리
    Map getCompanyCnt(CompanyRequestsDto dma_search);
    List<CompanyDto> getCompanyList(CompanyRequestsDto dma_search);
    Map saveCompanyList (List<CompanyDto> companyDto);

    // 공지사항
    Map getNoticeCnt(CommonCodeRequestDto.NoticeRequestsDto dma_search);
    List<NoticeDto> getNoticeList(CommonCodeRequestDto.NoticeRequestsDto dma_search);
    NoticeDto getNoticeDtl(CommonCodeRequestDto.NoticeRequestsDto dma_search);
    Map saveNotice (NoticeDto dmaNotice);
    Map saveNoticeDelete(NoticeDto dmaNotice);
    List<NoticeDto> getNoticeListForExcel(CommonCodeRequestDto.NoticeRequestsDto dma_search);

    // 협력사관리
    Map getPartnerCnt(ContPartnerRequestsDto dma_search);
    List<ContPartnerDto> getPartnerList(ContPartnerRequestsDto dma_search);
    Map savePartnerList (List<ContPartnerDto> dlt_partner);
    List<ContPartnerDto> getPartnerListForExcel(ContPartnerRequestsDto dma_search);

    List<CompanyDto> getContInfoList(BidRequest.BidSearchRequestDto bidSearchRequestDto);

    List<EmployeeDto> getEmpInfoList(BidRequest.BidSearchRequestDto bidSearchRequestDto);

    List selectCodeList(Map commonCode);
    List selectElecCommonCodeList(Map commonCode);

    Map getMemberCnt(MemberRequestDto.MemberSearchRequestDto memberSearchRequestDto);
    List<MemberDto> getMemberList(MemberRequestDto.MemberSearchRequestDto memberSearchRequestDto);
    Map saveMemberList(List<MemberDto> memberList);

}
