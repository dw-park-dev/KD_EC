package com.kdiwin.kdpp.contract.controller;

import com.kdiwin.kdpp.contract.dto.ContractRequest;
import com.kdiwin.kdpp.contract.service.ContractService;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.util.Result;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@Slf4j
@Controller
@RequiredArgsConstructor
@RequestMapping("/api/contract")
public class ContractController {

    private final ContractService contractService;

    // 전자계약 체결 및 등록 - 일괄등록 조회
    @PostMapping("/getContractMsgNo")
    @ResponseBody
    public Map<String, Object> getContractMsgNo(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();

        try {
            contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
            contractSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

            result.setData("dma_contMsgNo", contractService.getContractMsgNo(contractSearchRequest.getDma_search().getContMsgNo()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "저장되지 않은 계약관리번호 입니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결 및 등록 - 새문서 (채번)
    @PostMapping("/getNextContMsgNo")
    @ResponseBody
    public Map<String, Object> getNextContMsgNo() {
        Result result = new Result();
        try {
            result.setData("dma_contReg", contractService.getNextContMsgNo());            
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 번호를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결 및 등록 - 수정권한 체크
    @PostMapping("/getEditAuth")
    @ResponseBody
    public Map<String, Object> getEditAuth(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();

        contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
        contractSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

        try {
            result.setData("dma_contAuth", contractService.getEditAuth(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 수정권한을 체크하는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결 및 등록 - 저장
    @PostMapping("/saveContMst")
    @ResponseBody
    public Map<String, Object> saveContMst(@RequestBody ContractRequest.SaveContractRequest saveContractRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            saveContractRequest.getDma_contReg().setEmpNo(user.getUsername());

            result.setData("result", contractService.saveContMst(saveContractRequest.getDma_contReg()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약을 저장하는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결 및 등록 - 삭제/취소
    @PostMapping("/deleteContMst")
    @ResponseBody
    public Map<String, Object> deleteContMst(@RequestBody ContractRequest.SaveContractRequest saveContractRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        saveContractRequest.getDma_contReg().setEmpNo(user.getUsername());
        try {
            result.setData("dma_contReg", contractService.deleteContMst(saveContractRequest.getDma_contReg()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약을 삭제/취소 하는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결 및 등록 - 공인인증
    @PostMapping("/saveCertContMst")
    @ResponseBody
    public Map<String, Object> saveCertContMst(@RequestBody ContractRequest.SaveContractRequest saveContractRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        saveContractRequest.getDma_contReg().setEmpNo(user.getUsername()); // 로그인사용자
        try {
            result.setData("result", contractService.saveCertContMst(saveContractRequest.getDma_contReg()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 공인인증 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결 및 등록 - 계약완료
    @PostMapping("/saveCompleteContMst")
    @ResponseBody
    public Map<String, Object> saveCompleteContMst(@RequestBody ContractRequest.SaveContractRequest saveContractRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        saveContractRequest.getDma_contReg().setEmpNo(user.getUsername());
        try {
            result.setData("dma_contReg", contractService.saveCompleteContMst(saveContractRequest.getDma_contReg()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 계약완료 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결 및 등록 - 계약해지
    @PostMapping("/saveCancelContMst")
    @ResponseBody
    public Map<String, Object> saveCancelContMst(@RequestBody ContractRequest.SaveContractRequest saveContractRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        saveContractRequest.getDma_contReg().setEmpNo(user.getUsername());
        try {
            result.setData("dma_contReg", contractService.saveCancelContMst(saveContractRequest.getDma_contReg()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 계약해지 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결 및 등록 - 연장/담당
    @PostMapping("/saveExtendAndEmpMst")
    @ResponseBody
    public Map<String, Object> saveExtendAndEmpMst(@RequestBody ContractRequest.SaveContractRequest saveContractRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        saveContractRequest.getDma_contReg().setEmpNo(user.getUsername());
        try {
            result.setData("dma_contReg", contractService.saveExtendAndEmpMst(saveContractRequest.getDma_contReg()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 연장/담당 처리 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결 및 등록 - 일괄등록 사업장 조회
    @PostMapping("/getVkburList")
    @ResponseBody
    public Map<String, Object> getVkburList(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();

        try {
            contractSearchRequest.getDma_search().setEmpNo(user.getUsername());

            String auths = user.getAuthoritiesStr();
            if (auths.contains("10000")) {
                contractSearchRequest.getDma_search().setSearchDiv("ALL");
            }

            result.setData("dlt_vkbur", contractService.getVkburList(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "사업장 리스트를 조회하는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결 및 등록 - 일괄등록 조회
    @PostMapping("/getCopyPartnerList")
    @ResponseBody
    public Map<String, Object> getCopyPartnerList(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();

        try {
            contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
            contractSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

            String auths = user.getAuthoritiesStr();
            log.info("김성현 : {}", auths);
            if (auths.contains("10000")) {
                contractSearchRequest.getDma_search().setSearchDiv("ALL");
            }

            result.setData("dlt_contPartner", contractService.getCopyPartnerList(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 일괄등록 리스트를 조회하는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결 및 등록 - 일괄등록 저장
    @PostMapping("/saveContAllCopy")
    @ResponseBody
    public Map<String, Object> saveContAllCopy(@RequestBody ContractRequest.SaveContAllCopyRequest saveContAllCopyRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();

        try {
            contractService.saveContAllCopy(saveContAllCopyRequest.getDlt_cont(), saveContAllCopyRequest.getDlt_dept(), saveContAllCopyRequest.getDlt_emp(), saveContAllCopyRequest.getDlt_file(), user);
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약을 저장하는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결 및 등록 - 참조부서 저장
    @PostMapping("/saveRefDeptList")
    @ResponseBody
    public Map<String, Object> saveRefDeptList(@RequestBody ContractRequest.SaveContractRequest saveContractRequest, @AuthenticationPrincipal User user) {

        Result result = new Result();
        try {
            result.setData("result", contractService.saveRefDept(saveContractRequest.getDlt_dept(), saveContractRequest.getDma_contReg()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "참조부서를 저장하는 도중 오류가 발생하였습니다.");
        }
         return result.getResult();
    }

    // 전자계약 체결 및 등록 - 참조사원 저장
    @PostMapping("/saveRefEmpList")
    @ResponseBody
    public Map<String, Object> saveRefEmpList(@RequestBody ContractRequest.SaveContractRequest saveContractRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            result.setData("result", contractService.saveRefEmp(saveContractRequest.getDlt_emp(), saveContractRequest.getDma_contReg()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "참조부서를 저장하는 도중 오류가 발생하였습니다.");
        }
         return result.getResult();
    }
    
    // 전자계약 체결 및 등록 - 상세조회
    @PostMapping("/getContMstDtl")
    @ResponseBody
    public Map<String, Object> getContMstDtl(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
            contractSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

            result.setData("dma_contReg", contractService.getContMstDtl(contractSearchRequest.getDma_search()));
            result.setData("dlt_dept", contractService.getContRefDeptList(contractSearchRequest.getDma_search()));
            result.setData("dlt_emp", contractService.getContRefEmpList(contractSearchRequest.getDma_search()));
            result.setData("dlt_contFile", contractService.getContFileList(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약을 조회하는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 현황 - 리스트 조회
    @PostMapping("/getContMst")
    @ResponseBody
    public Map<String, Object> getContMst(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
            contractSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

            result.setData("dma_totalCnt", contractService.getContMstCnt(contractSearchRequest.getDma_search()));
            result.setData("dlt_contract", contractService.getContMst(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 현황 - 첨부파일 및 자동연장 조회
    @PostMapping("/getContFileAndExtendList")
    @ResponseBody
    public Map<String, Object> getContFileAndExtendList(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
            contractSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

            result.setData("dlt_contFile", contractService.getContFileList(contractSearchRequest.getDma_search()));
            result.setData("dlt_contExtend", contractService.getContExtend(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 파일 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 현황 - 일괄 공인인증
    @PostMapping("/saveCertContList")
    @ResponseBody
    public Map<String, Object> saveCertContList(@RequestBody ContractRequest.SaveCertContRequest saveCertContRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            result.setData("result", contractService.saveCertContList(saveCertContRequest.getDlt_cont(), saveCertContRequest.getDma_signReq()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "일괄 공인인증 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 현황 - 엑셀 다운로드
    @PostMapping("/getContMstForExcel")
    @ResponseBody
    public Map<String, Object> getContMstForExcel(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
            contractSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

            result.setData("dlt_excelContract", contractService.getContMstForExcel(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 리스트 엑셀 다운로드 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }
    
    // 전자계약 체결현황 - 리스트 조회
    @PostMapping("/getContSignList")
    @ResponseBody
    public Map<String, Object> getContSignList(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
            contractSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

            result.setData("dma_totalCnt", contractService.getContSignCnt(contractSearchRequest.getDma_search()));
            result.setData("dlt_contractSign", contractService.getContSignList(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 체결 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약 체결현황 - 엑셀 다운로드용 리스트
    @PostMapping("/getContSignListForExcel")
    @ResponseBody
    public Map<String, Object> getContSignListForExcel(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
            contractSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

            result.setData("dlt_excelContractSign", contractService.getContSignListForExcel(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 체결 리스트 엑셀 다운로드 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }
    
    // 계약만료예정관리 - 캘린더 조회
    @PostMapping("/getContExpCntList")
    @ResponseBody
    public Map<String, Object> getContExpCntList(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
            contractSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

            result.setData("dlt_contExpCnt", contractService.getContExpCntList(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "계약 만료 예정 관리를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약체결(협력사) - 수정권한 조회
    @PostMapping("/getEditPartnerAuth")
    @ResponseBody
    public Map<String, Object> getEditPartnerAuth(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest , @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
            contractSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

            result.setData("dma_contPartnerAuth", contractService.getEditPartnerAuth(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "수정권한을 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약현황(협력사) - 리스트 조회
    @PostMapping("/getPartnerContMst")
    @ResponseBody
    public Map<String, Object> getPartnerContMst(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest , @AuthenticationPrincipal User user) {
        Result result = new Result();

        try {
            contractSearchRequest.getDma_search().setPartnerId(user.getPartnerCd());

            result.setData("dma_totalCnt", contractService.getPartnerContMstCnt(contractSearchRequest.getDma_search()));
            result.setData("dlt_partnerContract", contractService.getPartnerContMst(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약(협력사) 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 전자계약현황(협력사) - 엑셀 다운로드용 조회
    @PostMapping("/getPartnerContMstForExcel")
    @ResponseBody
    public Map<String, Object> getPartnerContMstForExcel(@RequestBody ContractRequest.ContractSearchRequest contractSearchRequest , @AuthenticationPrincipal User user) {
        Result result = new Result();

        try {
            contractSearchRequest.getDma_search().setPartnerId(user.getPartnerCd());

            result.setData("dlt_excelPartnerContract", contractService.getPartnerContMstForExcel(contractSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약(협력사) 엑셀 다운로드 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 계약서검토이력 - 리스트 조회
    @PostMapping("/getContRevHistList")
    @ResponseBody
    public Map<String, Object> getContRevHistList(@RequestBody ContractRequest.ContHistSearchRequest contHistSearchRequest , @AuthenticationPrincipal User user) {
        Result result = new Result();
        //contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
        try {
            result.setData("dma_totalCnt", contractService.getContRevHistCnt(contHistSearchRequest.getDma_search()));
            result.setData("dlt_contHist", contractService.getContRevHistList(contHistSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "계약서검토이력 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 계약서검토이력 - 엑셀 다운로드용
    @PostMapping("/getContRevHistListForExcel")
    @ResponseBody
    public Map<String, Object> getContRevHistListForExcel(@RequestBody ContractRequest.ContHistSearchRequest contHistSearchRequest , @AuthenticationPrincipal User user) {
        Result result = new Result();
        //contractSearchRequest.getDma_search().setEmpNo(user.getUsername());
        try {
            result.setData("dlt_excelContHist", contractService.getContRevHistListForExcel(contHistSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "계약서검토이력 리스트 엑셀 다운로드 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 계약서검토이력 - 법무팀 인원 조회
    @PostMapping("/getLegalEmpList")
    @ResponseBody
    public Map<String, Object> getLegalEmpList(@AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            result.setData("dlt_legalEmp", contractService.getLegalEmpList());
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "법무팀 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }
}
