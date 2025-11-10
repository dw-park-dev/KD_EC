package com.kdiwin.kdpp.contract.service;

import com.kdiwin.kdpp.batch.contract.mail.dto.KesContractDto;
import com.kdiwin.kdpp.contract.dto.ContractRequest.*;
import com.kdiwin.kdpp.domain.dto.*;
import com.kdiwin.kdpp.login.dto.User;

import java.util.List;
import java.util.Map;

public interface ContractService {

    // 전자계약 체결 및 등록
    ContractDto getContractMsgNo(String contMsgNo);
    Map getNextContMsgNo();
    ContractAuthDto getEditAuth(ContractRequestsDto dma_search);
    Map saveContMst(ContractDto dma_contReg);
    Map deleteContMst(ContractDto dma_contReg);
    Map saveCertContMst(ContractDto dma_contReg);
    Map saveCompleteContMst(ContractDto dma_contReg);
    Map saveCancelContMst(ContractDto dma_contReg);
    Map saveExtendAndEmpMst(ContractDto dma_contReg);
    Map saveRefDept(List<ContRefDeptDto> dlt_dept, ContractDto dmaReg);
    Map saveRefEmp(List<ContRefEmpDto> dlt_emp, ContractDto dmaReg);
    List<ContPartnerCopyDto> getCopyPartnerList(ContractRequestsDto dma_search);
    List<VkburDto> getVkburList(ContractRequestsDto dma_search);

    Map saveContAllCopy(List<ContractDto> dlt_cont, List<ContRefDeptDto> dlt_dept, List<ContRefEmpDto> dlt_emp, List<FileDto> dlt_file, User user);

    ContractDto getContMstDtl(ContractRequestsDto dma_search);
    List<ContRefDeptDto> getContRefDeptList(ContractRequestsDto dma_search);
    List<ContRefEmpDto> getContRefEmpList(ContractRequestsDto dma_search);

    // 전자계약 현황
    Map getContMstCnt (ContractRequestsDto dma_search);
    List<ContractDto> getContMst (ContractRequestsDto dma_search);
    List<FileDto> getContFileList(ContractRequestsDto dma_search);
    List<ContExtendDto> getContExtend(ContractRequestsDto dma_search);
    Map saveCertContList(List<ContractDto> dlt_cont, ContractDto dma_signReq);
    List<ContractDto> getContMstForExcel(ContractRequestsDto dma_search);

    // 전자계약 체결 현황
    Map getContSignCnt (ContractRequestsDto dma_search);
    List<ContractSignDto> getContSignList (ContractRequestsDto dma_search);
    List<ContractSignDto> getContSignListForExcel(ContractRequestsDto dma_search);

    // 계약만료예정관리
    List<ContExpCntDto> getContExpCntList(ContractRequestsDto dma_search);

    // 전자계약체결(협력사)
    ContractAuthDto getEditPartnerAuth(ContractRequestsDto dma_search);

    // 전자계약현황(협력사)
    Map getPartnerContMstCnt(ContractRequestsDto dma_search);
    List<ContractDto> getPartnerContMst(ContractRequestsDto dma_search);
    List<ContractDto> getPartnerContMstForExcel(ContractRequestsDto dma_search);


    // 계약서검토이력
    Map getContRevHistCnt(ContRevHistRequestDto dma_search);
    List<ContRevHistDto> getContRevHistList(ContRevHistRequestDto dma_search);
    List<EmployeeDto> getLegalEmpList();
    List<ContRevHistDto> getContRevHistListForExcel(ContRevHistRequestDto dma_search);

    // 그룹웨어 API
    Map saveKesContract(List<ContRevHistDto> contRevHistDtoList);
    Map updateKesContract(List<ContRevHistDto> contRevHistDtoList);
    Map updateKesReply(List<ContRevHistDto> contRevHistDtoList);
    KesContractDto getKesContract(ContKesRequestDto reqDocNo);
}
