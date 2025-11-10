package com.kdiwin.kdpp.contract.service.impl;

import com.kdiwin.kdpp.batch.contract.mail.dto.KesContractDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto;
import com.kdiwin.kdpp.common.dto.MailRequestDto;
import com.kdiwin.kdpp.common.mapper.FileMapper;
import com.kdiwin.kdpp.common.service.MailService;
import com.kdiwin.kdpp.common.service.SequenceService;
import com.kdiwin.kdpp.contract.dto.*;
import com.kdiwin.kdpp.contract.dto.ContractRequest.ContractRequestsDto;
import com.kdiwin.kdpp.contract.mapper.ContractMapper;
import com.kdiwin.kdpp.contract.service.ContractService;
import com.kdiwin.kdpp.domain.dto.*;
import com.kdiwin.kdpp.login.dto.User;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.ObjectUtils;

import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class ContractServiceImpl implements ContractService {

    private final ContractMapper contractMapper;

    private final FileMapper fileMapper;

    private final SequenceService sequenceService;

    private final MailService mailService;

    @Override
    public ContractDto getContractMsgNo(String contMsgNo) {
        return contractMapper.selectContMsgNo(contMsgNo);
    }

    // 전자계약 체결 및 등록 - 새문서 (채번)
    @Override
    public Map<String, Object> getNextContMsgNo() {
        CommonCodeRequestDto.NextSnRequestDTO nextSnRequestDto = new CommonCodeRequestDto.NextSnRequestDTO();
        nextSnRequestDto.setBspCd("AA");
        nextSnRequestDto.setCdInd("MGNO");
        nextSnRequestDto.setSnInd("CT");

        NextSnResponseDto nextSnResponseDto = sequenceService.getNextSn(nextSnRequestDto);

        Map<String, Object> map = new HashMap<>();
        map.put("contMsgNo", nextSnResponseDto.getNextSn());

        return map;
    }

    // 전자계약 체결 및 등록 - 수정 권한체크
    @Override
    public ContractAuthDto getEditAuth(ContractRequestsDto dma_search) {
        return contractMapper.selectEditAuth(dma_search);
    }
    
    // 전자계약 체결 및 등록 - 저장
    @Override
    @Transactional
    public Map saveContMst(ContractDto dma_contReg) {
        ContractDto contDto = contractMapper.selectContMsgNo(dma_contReg.getContMsgNo());
        try {
            if (contDto != null) {
            	contractMapper.updateContMst(dma_contReg);
            } else {
            	contractMapper.insertContMst(dma_contReg);
            }

        } catch (Exception e) {
            throw new RuntimeException(e);
        }

        Map result = new HashMap<>();
        result.put("STATUS", "S");
        result.put("contMsgNo", dma_contReg.getContMsgNo());
        return result;
    }

    // 전자계약 체결 및 등록 - 삭제/취소
    @Override
    @Transactional
    public Map deleteContMst(ContractDto dma_contReg) {
        ContractDto contDto = contractMapper.selectContMsgNo(dma_contReg.getContMsgNo());
        try {

            // 법무팀 점검일 경우
            if (("H").equals(contDto.getContSts())) {
                ContractRequest.LegalCheckRequestDto legalCheckRequestDto = new ContractRequest.LegalCheckRequestDto();
                legalCheckRequestDto.setBspCd("AA");
                legalCheckRequestDto.setCdInd("CFRM");
                legalCheckRequestDto.setEmpNo(dma_contReg.getEmpNo());

                LegalCheckerDto legalCheckerDto = contractMapper.selectLegalChecker(legalCheckRequestDto);

                MailRequestDto mailRequestDto = new MailRequestDto();
                mailRequestDto.setContMsgNo(contDto.getContMsgNo());
                mailRequestDto.setName(legalCheckerDto.getName());
                mailRequestDto.setChargerId(legalCheckerDto.getEmail());

                // 메일전송
                mailService.sendCancelNotification(mailRequestDto);
            }
            // 상태 변경
            contractMapper.deleteContMst(dma_contReg);

        } catch (Exception e) {
            throw new RuntimeException(e);
        }

        Map result = new HashMap<>();
        result.put("STATUS", "S");
        return result;
    }

    // 전자계약 체결 및 등록 - 공인인증
    @Override
    @Transactional
    public Map saveCertContMst(ContractDto dma_contReg) {
        Map result = new HashMap<>();

        if (("Y").equals(dma_contReg.getPartnerYn())) { // 협력사 공인인증 일때
            SignKeyDto signKeyDto = contractMapper.selectPartnerSignKey(dma_contReg);

            if (signKeyDto != null && signKeyDto.getSignKeyKd().equals(dma_contReg.getSignkeyPartner())) {
                contractMapper.updateCertContMst(dma_contReg);
                result.put("STATUS", "S");
                return result;
            } else {
                result.put("STATUS", "F"); // 등록된 공인인증서가 아닙니다.
                return result;
            }

        } else {
            SignKeyDto signKeyDto = contractMapper.selectKDSignKey(dma_contReg);

            if (signKeyDto != null && signKeyDto.getSignKeyKd().equals(dma_contReg.getSignkeyKd())) {
                contractMapper.updateCertContMst(dma_contReg);
                result.put("STATUS", "S");
                return result;
            } else {
                result.put("STATUS", "F"); // 등록된 공인인증서가 아닙니다.
                return result;
            }
        }
    }

    // 전자계약 체결 및 등록 - 계약완료
    @Override
    @Transactional
    public Map saveCompleteContMst(ContractDto dma_contReg) {
        contractMapper.updateCompleteContMst(dma_contReg);

        Map result = new HashMap();
        result.put("STATUS", "S");

        return result;
    }

    // 전자계약 체결 및 등록 - 계약해지
    @Override
    @Transactional
    public Map saveCancelContMst(ContractDto dma_contReg) {
        Map result = new HashMap<>();

        if (("Y").equals(dma_contReg.getPartnerYn())) { // 협력사 계약해지 일때
            SignKeyDto signKeyDto = contractMapper.selectPartnerSignKey(dma_contReg);

            if (signKeyDto != null && signKeyDto.getSignKeyKd().equals(dma_contReg.getSignkeyCnclPartner())) {
                contractMapper.updateCancelContMst(dma_contReg);
                result.put("STATUS", "S");
            } else {
                result.put("STATUS", "F"); // T_PARTNER_SIGN에 등록된 인증서가 아닐시
            }
            return result;

        } else {
            SignKeyDto signKeyDto = contractMapper.selectKDSignKey(dma_contReg);

            if (signKeyDto != null && dma_contReg.getSignkeyCnclKd().equals(signKeyDto.getSignKeyKd())) {
                contractMapper.updateCancelContMst(dma_contReg);
                result.put("STATUS", "S");
            } else {
                result.put("STATUS", "F"); // T_KD_SIGN에 등록된 인증서가 아닐시
            }
            return result;
        }
    }
    
    // 전자계약 체결 및 등록 - 연장/담당
    @Override
    public Map saveExtendAndEmpMst(ContractDto dma_contReg) {
        contractMapper.updateExtendAndEmpMst(dma_contReg);
        
        Map result = new HashMap();
        result.put("STATUS", "S");

        return result;
    }
    
    // 전자계약 체결 및 등록 - 참조부서 저장
    @Override
    public Map saveRefDept(List<ContRefDeptDto> dlt_dept, ContractDto dmaReg) {
        Map result = new HashMap();

        // 김성현매니저 요청으로 저장되지 않은 계약번호도 저장할 수 있게 수정 pdw 2025.09.01
        /*ContractDto contDto = contractMapper.selectContMsgNo(dmaReg.getContMsgNo());
        if (contDto == null || contDto.getContMsgNo() == null || contDto.getContMsgNo().trim().isEmpty()) {
            result.put("STATUS", "E");
            result.put("MESSAGE", "저장된 계약관리번호가 아닙니다.");
            return result;
        }
*/
        for (ContRefDeptDto refDeptDto : dlt_dept) {
            String rowStatus = refDeptDto.getRowStatus();
            refDeptDto.setContMsgNo(dmaReg.getContMsgNo());

            if (rowStatus.equals("E")) {
                contractMapper.deleteRefDept(refDeptDto);
            } else {
                contractMapper.mergeRefDept(refDeptDto);
            }
        }
        result.put("STATUS", "S");

        return result;
    }

    // 전자계약 체결 및 등록 - 참조사원 저장
    @Override
    @Transactional
    public Map saveRefEmp(List<ContRefEmpDto> dlt_emp, ContractDto dmaReg ) {
        Map result = new HashMap();

        // 김성현매니저 요청으로 저장되지 않은 계약번호도 저장할 수 있게 수정 pdw 2025.09.01
        /*ContractDto contDto = contractMapper.selectContMsgNo(dmaReg.getContMsgNo());
        if (contDto == null || contDto.getContMsgNo() == null || contDto.getContMsgNo().trim().isEmpty()) {
            result.put("STATUS", "E");
            result.put("MESSAGE", "저장된 계약관리번호가 아닙니다.");
            return result;
        }*/
        for (ContRefEmpDto refEmpDto : dlt_emp) {
            String rowStatus = refEmpDto.getRowStatus();
            refEmpDto.setContMsgNo(dmaReg.getContMsgNo());

            if (rowStatus.equals("E")) {
                contractMapper.deleteRefEmp(refEmpDto);
            } else {
                contractMapper.mergeRefEmp(refEmpDto);
            }
        }

        result.put("STATUS", "S");

        return result;
    }

    @Override
    public List<VkburDto> getVkburList(ContractRequestsDto dma_search) {
        return contractMapper.selectVkburList(dma_search);
    }

    // 전자계약 체결 및 등록 - 일괄등록 조회
    @Override
    @Transactional(readOnly = true)
    public List<ContPartnerCopyDto> getCopyPartnerList(ContractRequestsDto dma_search) {
        String partnerNmArr = dma_search.getContPartnerNm();

        if (partnerNmArr != null && !partnerNmArr.isEmpty()) {
            List<String> partnerNmList = Arrays.stream(partnerNmArr.split(","))
                    .map(String::trim)
                    .filter(s -> !s.isEmpty())
                    .collect(Collectors.toList());

            dma_search.getContPartnerNmList().addAll(partnerNmList);
        }


        return contractMapper.selectCopyPartnerList(dma_search);
    }

    // 전자계약 체결 및 등록 - 일괄복사 저장
    @Override
    @Transactional
    public Map saveContAllCopy(List<ContractDto> dlt_cont, List<ContRefDeptDto> dlt_dept, List<ContRefEmpDto> dlt_emp, List<FileDto> dlt_file, User user) {
        try {
            if (dlt_cont != null && !dlt_cont.isEmpty()) {

                CommonCodeRequestDto.NextSnRequestDTO nextSnRequestDto = new CommonCodeRequestDto.NextSnRequestDTO();
                nextSnRequestDto.setBspCd("AA");
                nextSnRequestDto.setCdInd("MGNO");
                nextSnRequestDto.setSnInd("CT");


                for (ContractDto contractDto : dlt_cont) {
                    // SEQ 생성
                    NextSnResponseDto nextSnResponseDto = sequenceService.getNextSn(nextSnRequestDto);
                    contractDto.setContMsgNo(nextSnResponseDto.getNextSn());

                    // 일반 일때
                    if (contractDto.getContBiz().equals("ZZ")){
                        // 계약완료
                        contractDto.setContSts("D");
                    }
                    
                    ContractDto contDto =  contractMapper.selectContMsgNo(contractDto.getContMsgNo());
                    
                    if (contDto == null) {
                        // 전자계약 저장
                        contractDto.setSignPartnerDate(null);
                        contractDto.setSignCnclPtnrDate(null);
                        contractDto.setSignKdCnclDate(null);
                        contractDto.setEmpNo(user.getUsername());
                        contractMapper.insertContMst(contractDto);
                    } else {
                        // 전자계약 업데이트
                        contractDto.setSignPartnerDate(null);
                        contractDto.setSignCnclPtnrDate(null);
                        contractDto.setSignKdCnclDate(null);
                        contractDto.setEmpNo(user.getUsername());
                        contractMapper.updateCertContMst(contractDto);
                    }

                    // 참조부서 저장
                    if (dlt_dept != null && !dlt_dept.isEmpty()){
                        for (ContRefDeptDto contRefDeptDto : dlt_dept) {
                            contRefDeptDto.setContMsgNo(contractDto.getContMsgNo());
                            contractMapper.mergeRefDept(contRefDeptDto);
                        }
                    }

                    // 참조사원 저장
                    if (dlt_emp != null && !dlt_emp.isEmpty()) {
                        for (ContRefEmpDto contRefEmpDto : dlt_emp) {
                            contRefEmpDto.setContMsgNo(contractDto.getContMsgNo());
                            contractMapper.mergeRefEmp(contRefEmpDto);
                        }
                    }

                    // 파일 저장
                    if (dlt_file != null && !dlt_file.isEmpty()) {
                        for (FileDto fileDto : dlt_file) {
                            fileDto.setClsfct1(contractDto.getContMsgNo());
                            fileMapper.mergeFile(fileDto);
                        }
                    }
                }
            }

        } catch (Exception e) {
            throw new RuntimeException(e);
        }

        Map result = new HashMap<>();
        result.put("STATUS", "S");
        return result;
    }

    // 전자계약 체결 및 등록 - 상세조회
    @Override
    public ContractDto getContMstDtl(ContractRequestsDto dma_search) {
        return contractMapper.selectContMstDtl(dma_search);
    }

    // 전자계약 체결 및 등록 - 참조부서 조회
    @Override
    public List<ContRefDeptDto> getContRefDeptList(ContractRequestsDto dma_search) {
        return contractMapper.selectContRefDeptList(dma_search);
    }

    // 전자계약 체결 및 등록 - 참조사원 조회
    @Override
    public List<ContRefEmpDto> getContRefEmpList(ContractRequestsDto dma_search) {
        return contractMapper.selectContRefEmpList(dma_search);
    }

    // 전자계약 현황 - 리스트 CNT
    @Override
    public Map<String, Object> getContMstCnt(ContractRequestsDto dma_search) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", contractMapper.selectContMstCnt(dma_search));
        return map;
    }

    // 전자계약 현황 - 리스트 조회
    @Override
    @Transactional(readOnly = true)
    public List<ContractDto> getContMst(ContractRequestsDto dma_search) {
        return contractMapper.selectContMst(dma_search);
    }

    // 전자계약 현황 - 파일 리스트 조회
    @Override
    public List<FileDto> getContFileList(ContractRequestsDto dma_search) {
        return contractMapper.selectContFileList(dma_search);
    }

    // 전자계약 현황 - 자동연장 이력 조회
    @Override
    public List<ContExtendDto> getContExtend(ContractRequestsDto dma_search) {
        return contractMapper.selectContExtend(dma_search);
    }

    // 전자계약 현황 - 일괄 공인인증
    @Override
    @Transactional
    public Map saveCertContList(List<ContractDto> dlt_cont, ContractDto dma_signReq) {
        SignKeyDto signKeyDto = contractMapper.selectKDSignKey(dma_signReq);
        Map result = new HashMap();

        if (signKeyDto != null && dma_signReq.getSignkeyKd().equals(signKeyDto.getSignKeyKd())) {
            for (ContractDto contractDto : dlt_cont) {
                contractMapper.updateCertContMst(contractDto);
            }
            result.put("STATUS", "S");
        } else {
            result.put("STATUS", "F"); // T_KD_SIGN에 등록된 인증서가 아닐시
        }

        return result;
    }

    @Override
    public List<ContractDto> getContMstForExcel(ContractRequestsDto dma_search) {
        return contractMapper.selectContMstForExcel(dma_search);
    }

    // 전자계약 체결현황 - 리스트 CNT
    @Override
    public Map<String, Object> getContSignCnt(ContractRequestsDto dma_search) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", contractMapper.selectContSignCnt(dma_search));
        return map;
    }

    // 전자계약 체결현황 - 리스트 조회
    @Override
    public List<ContractSignDto> getContSignList(ContractRequestsDto dma_search) {
        return contractMapper.selectContSignList(dma_search);
    }

    @Override
    public List<ContractSignDto> getContSignListForExcel(ContractRequestsDto dma_search) {
        return contractMapper.selectContSignListForExcel(dma_search);
    }

    // 계약만료예정관리 - 리스트 조회
    @Override
    @Transactional(readOnly = true)
    public List<ContExpCntDto> getContExpCntList(ContractRequestsDto dma_search) {
        return contractMapper.selectContExpCntList(dma_search);
    }

    @Override
    public ContractAuthDto getEditPartnerAuth(ContractRequestsDto dma_search) {
        return contractMapper.selectEditPartnerAuth(dma_search);
    }

    // 전자계약현황(협력사) - 리스트 CNT
    @Override
    public Map getPartnerContMstCnt(ContractRequestsDto dma_search) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", contractMapper.selectPartnerContMstCnt(dma_search));
        return map;
    }

    // 전자계약현황(협력사) - 리스트 조회
    @Override
    public List<ContractDto> getPartnerContMst(ContractRequestsDto dma_search) {
        return contractMapper.selectPartnerContMst(dma_search);
    }

    @Override
    public List<ContractDto> getPartnerContMstForExcel(ContractRequestsDto dma_search) {
        return contractMapper.selectPartnerContMstForExcel(dma_search);
    }

    // 계약서검토이력 - 리스트 CNT
    @Override
    public Map getContRevHistCnt(ContractRequest.ContRevHistRequestDto dma_search) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", contractMapper.selectContRevHistCnt(dma_search));
        return map;
    }

    // 계약서검토이력 - 리스트 조회
    @Override
    public List<ContRevHistDto> getContRevHistList(ContractRequest.ContRevHistRequestDto dma_search) {
        return contractMapper.selectContRevHistList(dma_search);
    }

    // 계약서검토이력 - 법무팀 인원 조회
    @Override
    public List<EmployeeDto> getLegalEmpList() {
        return contractMapper.selectLegalEmpList();
    }

    @Override
    public List<ContRevHistDto> getContRevHistListForExcel(ContractRequest.ContRevHistRequestDto dma_search) {
        return contractMapper.selectContRevHistListForExcel(dma_search);
    }

    // 계약서검토이력 - 계약서 생성 그룹웨어 API
    @Override
    @Transactional
    public Map saveKesContract(List<ContRevHistDto> contRevHistDtoList) {
        Map<String, Object> result = new HashMap<>();

        try {
            for (ContRevHistDto contract : contRevHistDtoList) {
                if (ObjectUtils.isEmpty(contract.getConStatus())) {
                    contract.setConStatus("1"); // 기본값: 대기
                }
                contractMapper.insertKesContract(contract);
            }
            result.put("status", "success");
        } catch (DuplicateKeyException e) {
            log.error("[ERROR] saveKesContract: Duplicate key constraint violation", e);
            result.put("status", "error");
            result.put("message", "중복된 문서번호입니다.");
            throw e;
        } catch (Exception e) {
            log.error("[ERROR] saveKesContract: Error occurred while saving contracts", e);
            result.put("status", "error");
            result.put("message", "계약 정보 저장 중 오류가 발생했습니다.");
            throw e;
        }

        return result;
    }

    // 계약서검토이력 - 계약서 업데이트 그룹웨어 API
    @Override
    @Transactional
    public Map updateKesContract(List<ContRevHistDto> contRevHistDtoList) {
        Map<String, Object> result = new HashMap<>();

        for (ContRevHistDto contract : contRevHistDtoList) {
            contractMapper.updateKesContract(contract);
        }
        result.put("status", "success");

        return result;
    }

    // 계약서검토이력 - 계약서 업데이트 그룹웨어 API
    @Override
    @Transactional
    public Map updateKesReply(List<ContRevHistDto> contRevHistDtoList) {
        Map<String, Object> result = new HashMap<>();

        for (ContRevHistDto contract : contRevHistDtoList) {
            contractMapper.updateKesContractReply(contract);
        }
        result.put("status", "success");

        return result;
    }

    @Override
    public KesContractDto getKesContract(ContractRequest.ContKesRequestDto requestDto) {
        try {
            log.debug("매퍼 호출 시작 - reqDocNo: {}", requestDto.getReqDocNo());
            KesContractDto result = contractMapper.selectKesContract(requestDto);
            log.debug("매퍼 호출 완료 - result: {}", result);
            return result;
        } catch (Exception e) {
            log.warn("계약서 조회 결과 없음 또는 오류 - reqDocNo: {}, error: {}",
                    requestDto.getReqDocNo(), e.getMessage());
            // 데이터가 없거나 조회 오류시 null 반환 (컨트롤러에서 "계약서를 찾을 수 없습니다" 처리)
            return null;
        }
    }
}
