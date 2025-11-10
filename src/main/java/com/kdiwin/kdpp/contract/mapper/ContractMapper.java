package com.kdiwin.kdpp.contract.mapper;

import com.kdiwin.kdpp.batch.contract.mail.dto.KesContractDto;
import com.kdiwin.kdpp.contract.dto.ContractRequest.*;
import com.kdiwin.kdpp.contract.dto.ContractRequest.ContractRequestsDto;
import com.kdiwin.kdpp.contract.dto.SignKeyDto;
import com.kdiwin.kdpp.domain.dto.*;
import org.apache.ibatis.annotations.Mapper;

import java.io.File;
import java.util.List;

@Mapper
public interface ContractMapper {

    // 전자계약 체결 및 등록
    ContractDto selectContMsgNo(String contMsgNo);
    ContractAuthDto selectEditAuth (ContractRequestsDto contractRequestsDto);
    void insertContMst(ContractDto contractDto);
    void updateContMst(ContractDto contractDto);
    LegalCheckerDto selectLegalChecker(LegalCheckRequestDto legalCheckRequestDto);
    void deleteContMst(ContractDto contractDto);
    SignKeyDto selectKDSignKey(ContractDto contractDto);
    SignKeyDto selectPartnerSignKey(ContractDto contractDto);
    void updateCertContMst(ContractDto contractDto);
    void updateCompleteContMst(ContractDto contractDto);
    void updateCancelContMst(ContractDto contractDto);
    void updateExtendAndEmpMst(ContractDto contractDto);
    ContractDto selectContMstDtl(ContractRequestsDto contractRequestsDto);
    List<ContRefDeptDto> selectContRefDeptList(ContractRequestsDto contractRequestsDto);
    List<ContRefEmpDto> selectContRefEmpList(ContractRequestsDto contractRequestsDto);
    void mergeRefDept(ContRefDeptDto contRefDeptDto);
    void deleteRefDept(ContRefDeptDto contRefDeptDto);
    void mergeRefEmp(ContRefEmpDto contRefEmpDto);
    void deleteRefEmp(ContRefEmpDto contRefEmpDto);
    List<ContPartnerCopyDto> selectCopyPartnerList (ContractRequestsDto contractRequestsDto);
    List<VkburDto> selectVkburList(ContractRequestsDto contractRequestsDto);

    // 전자계약 현황
    DeptDto selectDept (ContractRequestsDto contractRequestsDto);
    int selectContMstCnt(ContractRequestsDto contractRequestsDto);
    List<ContractDto> selectContMst(ContractRequestsDto contractRequestsDto);
    List<FileDto> selectContFileList(ContractRequestsDto contractRequestsDto);
    List<ContExtendDto> selectContExtend(ContractRequestsDto contractRequestsDto);
    List<ContractDto> selectContMstForExcel(ContractRequestsDto contractRequestsDto);

    // 전자계약 체결 현황
    int selectContSignCnt(ContractRequestsDto contractRequestsDto);
    List<ContractSignDto> selectContSignList(ContractRequestsDto contractRequestsDto);
    List<ContractSignDto> selectContSignListForExcel(ContractRequestsDto contractRequestsDto);

    // 계약 만료 예정 관리
    List<ContExpCntDto> selectContExpCntList(ContractRequestsDto contractRequestsDto);

    // 전자계약체결(협력사)
    ContractAuthDto selectEditPartnerAuth(ContractRequestsDto contractRequestsDto);

    // 전자계약현황(협력사)
    int selectPartnerContMstCnt(ContractRequestsDto contractRequestsDto);
    List<ContractDto> selectPartnerContMst(ContractRequestsDto contractRequestsDto);
    List<ContractDto> selectPartnerContMstForExcel(ContractRequestsDto contractRequestsDto);

    // 계약서 검토이력
    int selectContRevHistCnt(ContRevHistRequestDto contRevHistRequestDto);
    List<ContRevHistDto> selectContRevHistList(ContRevHistRequestDto contRevHistRequestDto);
    List<EmployeeDto> selectLegalEmpList();
    List<ContRevHistDto> selectContRevHistListForExcel(ContRevHistRequestDto contRevHistRequestDto);

    // 계약서 검토이력 - API
    int insertKesContract(ContRevHistDto contRevHistDto);
    int updateKesContract(ContRevHistDto contRevHistDto);
    int updateKesContractReply(ContRevHistDto contRevHistDto);
    KesContractDto selectKesContract(ContKesRequestDto contKesRequestDto);
}
