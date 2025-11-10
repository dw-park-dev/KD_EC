package com.kdiwin.kdpp.common.mapper;

import java.util.List;
import java.util.Map;

import com.kdiwin.kdpp.bidding.dto.BidMstDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto;
import com.kdiwin.kdpp.common.dto.MemberRequestDto;
import com.kdiwin.kdpp.contract.dto.ContractRequest;
import com.kdiwin.kdpp.domain.dto.*;
import org.apache.ibatis.annotations.Mapper;

import com.kdiwin.kdpp.bidding.dto.BidRequest;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.CompanyRequestsDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.ContCommonCodeRequestsDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.ContPartnerRequestsDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.DeptRequestsDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.NoticeRequestsDto;
import com.kdiwin.kdpp.common.dto.VkuRequest.VkuSearchRequestDto;

@Mapper
public interface CommonMapper {

    List selectCommonSearchItem();

    List selectCommonGroup(Map dmaSearch);

    List selectCommonCodeList(Map dmaCommonGrp);
    
//    전자계약 Start
    // 메인
    List<NoticeDto> selectTop11Notice(NoticeRequestsDto noticeRequestsDto);
    List<ContractDto> selectContMyDocs(ContractRequest.MainContractRequestDto mainContractRequestDto);
    List<BidMstDto> selectBidMyDocs(BidRequest.MainBidRequestDto mainBidRequestDto);

    // 운영코드관리
    List<ContCommonCodeDto> selectCodeGrpList(ContCommonCodeRequestsDto dmaSearch);
    List<ContCommonCodeDto> selectCommonGroupList(ContCommonCodeRequestsDto dmaSearch);
    List<ContCommonCodeDto> selectContCommonCodeList(ContCommonCodeRequestsDto dmaSearch);
    int insertContCommonGrp(ContCommonCodeDto dltCommonGrp);
    int updateContCommonGrp(ContCommonCodeDto dltCommonGrp);
    int insertContCommonCode(ContCommonCodeDto dltCommonCode);
    int updateContCommonCode(ContCommonCodeDto dltCommonCode);

    // 사용자관리
    int selectUserCnt(DeptRequestsDto deptRequestsDto);
    List<EmployeeDto> selectUserList(DeptRequestsDto deptRequestsDto);
    List<DeptDto> selectDeptList(DeptRequestsDto deptRequestsDto);
    int insertUserList(EmployeeDto employeeDto);
    int updateUserList(EmployeeDto employeeDto);
    List<EmployeeDto> selectUserListForExcel(DeptRequestsDto deptRequestsDto);
    
    // 회사관리
    int selectCompanyCnt(CompanyRequestsDto companyRequestsDto);
    List<CompanyDto> selectCompanyList(CompanyRequestsDto companyRequestsDto);
    int insertCompany(CompanyDto companyDto);
    int updateCompany(CompanyDto companyDto);

    // 공지사항
    int selectNoticeCnt(NoticeRequestsDto noticeRequestsDto);
    List<NoticeDto> selectNoticeList(NoticeRequestsDto noticeRequestsDto);
    NoticeDto selectNoticeDtl(NoticeRequestsDto noticeRequestsDto);
    int insertNotice(NoticeDto dmaNotice);
    int updateNotice(NoticeDto dmaNotice);
    int deleteNotice(NoticeDto dmaNotice);
    List<NoticeDto> selectNoticeListForExcel(NoticeRequestsDto noticeRequestsDto);

    // 협력사관리
    int selectPartnerCnt(ContPartnerRequestsDto contPartnerRequestsDto);
    List<ContPartnerDto> selectPartnerList(ContPartnerRequestsDto contPartnerRequestsDto);
    int insertPartner(ContPartnerDto dlt_partner);
    int updatePartner(ContPartnerDto dlt_partner);
    List<ContPartnerDto> selectPartnerListForExcel(ContPartnerRequestsDto contPartnerRequestsDto);

    List<CompanyDto> selectContInfoList(BidRequest.BidSearchRequestDto bidSearchRequestDto);
    List<EmployeeDto> selectEmpInfoList(BidRequest.BidSearchRequestDto bidSearchRequestDto);

    List selectCodeList(Map commonCode);
    
    List selectElecCommonCodeList(Map commonCode);
    
    List<VkburDto> selectVkburList(VkuSearchRequestDto vkuSearchRequestDto);
    
    List<KunnrDto> selectKunnrList(VkuSearchRequestDto vkuSearchRequestDto);

    int selectMemberCnt(MemberRequestDto.MemberSearchRequestDto memberSearchRequestDto);
    List<MemberDto> selectMemberList(MemberRequestDto.MemberSearchRequestDto memberSearchRequestDto);
    int insertMemberList(MemberDto memberDto);
    int updateMemberList(MemberDto memberDto);

}
