package com.kdiwin.kdpp.common.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.kdiwin.kdpp.bidding.dto.BidRequest;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.SaveConPartnerRequest;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.ConPartnerRequest;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.ContCommonCodeRequest;
import com.kdiwin.kdpp.common.dto.EmployeeRequestDto;
import com.kdiwin.kdpp.common.dto.MemberRequestDto;
import com.kdiwin.kdpp.common.dto.VkuRequest;
import com.kdiwin.kdpp.common.dto.VkuRequest.VkuSearchRequest;
import com.kdiwin.kdpp.contract.dto.ContractRequest;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.system.dto.CommonCodeRequest.CommonGroupRequestDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.CompanyRequest;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.DeptRequest;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.SaveCompanyRequest;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.SaveContCommonCodeListRequest;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.SaveContCommonGrpListRequest;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.SaveNoticeRequest;
import com.kdiwin.kdpp.common.service.CommonService;
import com.kdiwin.kdpp.util.Result;
import com.kdiwin.kdpp.util.UserInfo;

import lombok.RequiredArgsConstructor;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import lombok.extern.slf4j.Slf4j;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Slf4j
@Controller
@RequestMapping("/api/common")
@RequiredArgsConstructor
public class CommonController {

    private final CommonService commonService;
    private final ObjectMapper objectMapper;
    
    private UserInfo user;

    
// 전자계약 Start

    // 메인 - 공지사항
    @PostMapping("/getTop11Notice")
    @ResponseBody
    public Map<String, Object> getTop11Notice(@RequestBody CommonCodeRequestDto.NoticeRequest noticeRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            if (noticeRequest.getDma_search().getBoardType().equals("AA")){
                result.setData("dlt_contNotice", commonService.getTop11Notice(noticeRequest.getDma_search()));
            } else {
                result.setData("dlt_bidNotice", commonService.getTop11Notice(noticeRequest.getDma_search()));
            }
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "공지사항 TOP11 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 메인 - 전자계약 내처리문서, 내참조문서
    @PostMapping("/getContMyDocs")
    @ResponseBody
    public Map<String, Object> getContMyDocs(@RequestBody ContractRequest.MainSearchRequest mainSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            log.info("유저 정보1: {}", user);
            log.info("파라미터1: {}", mainSearchRequest);

            mainSearchRequest.getDma_search().setLoginType(user.getLoginType());
            mainSearchRequest.getDma_search().setEmpNo(user.getUsername());
            mainSearchRequest.getDma_search().setPartnerCd(user.getPartnerCd());
            mainSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

            if (mainSearchRequest.getDma_search().getType().equals("A")){
                result.setData("dlt_contMyDoc", commonService.getContMyDocs(mainSearchRequest.getDma_search()));
            } else {
                result.setData("dlt_contRefMyDoc", commonService.getContMyDocs(mainSearchRequest.getDma_search()));
            }
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 문서 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 메인 - 전자입찰 내처리문서, 내참조문서
    @PostMapping("/getBidMyDocs")
    @ResponseBody
    public Map<String, Object> getBidMyDocs(@RequestBody BidRequest.MainSearchRequest mainSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            log.info("유저 정보2: {}", user);
            log.info("파라미터2: {}", mainSearchRequest);

            mainSearchRequest.getDma_search().setLoginType(user.getLoginType());
            mainSearchRequest.getDma_search().setEmpNo(user.getUsername());
            mainSearchRequest.getDma_search().setPartnerCd(user.getPartnerCd());
            mainSearchRequest.getDma_search().setDeptCd(user.getDeptCd());

            if (mainSearchRequest.getDma_search().getType().equals("A")){
                result.setData("dlt_bidMyDoc", commonService.getBidMyDocs(mainSearchRequest.getDma_search()));
            } else {
                result.setData("dlt_bidRefMyDoc", commonService.getBidMyDocs(mainSearchRequest.getDma_search()));
            }
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자계약 문서 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }
    
    // 운영코드관리
    @PostMapping("/getCodeGrpList")
    @ResponseBody
    public Map<String, Object> getCodeGrpList(@RequestBody ContCommonCodeRequest contCommonCodeRequest) {
        Result result = new Result();        
        try {
            result.setData("dlt_codeGrp", commonService.getCodeGrpList(contCommonCodeRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "코드그룹 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getCommonGroupList")
    @ResponseBody
    public Map<String, Object> getCommonGroupList(@RequestBody ContCommonCodeRequest contCommonCodeRequest) {
        Result result = new Result();        
        try {
            result.setData("dlt_commonGrp", commonService.getCommonGroupList(contCommonCodeRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "대분류 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getContCommonCodeList")
    @ResponseBody
    public Map<String, Object> getContCommonCodeList(@RequestBody ContCommonCodeRequest contCommonCodeRequest) {
        Result result = new Result();        
        try {
            result.setData("dlt_commonCode", commonService.getContCommonCodeList(contCommonCodeRequest.getDma_dtlSearch()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "운영코드 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

	/**
	 * saveCommonGrp - 공통그룹 리스트를 등록 수정 삭제 한다.
	 * 
	 * @date 2017.12.22
	 * @param {} dlt_commonGrp ( 공통코드그룹 상태인( C,U,D ) 리스트 ), dma_search ( 조회조건 )
	 * @returns mv dlt_result (입력,수정,삭제된 건수 및 상태), dlt_commonGrp ( 공통코드 그룹 리스트 )
	 * @author Inswave Systems
	 * @example
	 */
    @PostMapping("/saveCommonGrpList")
    @ResponseBody
	public Map<String, Object> saveCommonGrpList(@RequestBody SaveContCommonGrpListRequest saveContCommonGrpListRequest) {
		Result result = new Result();
		try {
			Map hash = commonService.saveCommonGrpList(saveContCommonGrpListRequest.getDlt_commonGrp());
			result.setData("dma_result", hash);
            result.setStatus(result.STATUS_SUCESS);
		} catch (Exception ex) {
			result.setMsg(result.STATUS_ERROR, "공통 코드 그룹 저장도중 오류가 발생하였습니다.");
		}
		return result.getResult();
	}

	/**
	 * saveCommonGrpAll - 공통그룹코드 리스트를 등록 수정 삭제 한다.
	 * 
	 * @date 2017.12.22
	 * @param {} dlt_commonCode ( 공통코드 상태인( C,U,D ) 리스트 ), dma_commonGrp ( 조회조건 )
	 * @returns mv dma_result ( 입력,수정,삭제된 건수 및 상태 ), dlt_commonCode ( 공통코드 리스트 )
	 * @author Inswave Systems
	 * @example
	 */
    @PostMapping("/saveCommonGrpAll")
    @ResponseBody
	public Map<String, Object> saveCommonCodeList(@RequestBody SaveContCommonCodeListRequest saveContCommonCodeListRequest) {
		Result result = new Result();
		try {
			Map hash = commonService.saveCommonGrpCodeList(saveContCommonCodeListRequest.getDlt_commonCode());
			result.setData("dma_result", hash);
            result.setStatus(result.STATUS_SUCESS);
		} catch (Exception ex) {
			result.setMsg(result.STATUS_ERROR, "공통 코드 저장도중 오류가 발생하였습니다.");
		}
		return result.getResult();
	}

    // 사용자관리
    @PostMapping("/getUserList")
    @ResponseBody
    public Map<String, Object> getUserList(@RequestBody DeptRequest deptRequest) {
    	
        Result result = new Result();
        try {
            result.setData("dma_totalCnt", commonService.getUserCnt(deptRequest.getDma_search()));
            result.setData("dlt_userList", commonService.getUserList(deptRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "사용자 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 사용자관리 - 엑셀다운로드
    @PostMapping("/getUserListForExcel")
    @ResponseBody
    public Map<String, Object> getUserListForExcel(@RequestBody DeptRequest deptRequest) {

        Result result = new Result();
        try {
            result.setData("dlt_excelUserList", commonService.getUserListForExcel(deptRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "사용자 리스트 엑셀 다운로드 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getDeptList")
    @ResponseBody
    public Map<String, Object> getDeptList(@RequestBody DeptRequest deptRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_dept", commonService.getDeptList(deptRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "부서 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveUserList")
    @ResponseBody
	public Map<String, Object> saveUserList(@RequestBody EmployeeRequestDto.SaveUserListRequest saveUserListRequest) {
		Result result = new Result();
		try {
            result.setData("dlt_user",commonService.saveUserList(saveUserListRequest.getDlt_userList()));
            result.setStatus(result.STATUS_SUCESS);
		} catch (Exception ex) {
			ex.printStackTrace();
			result.setMsg(result.STATUS_ERROR, "사용자 저장 도중 오류가 발생하였습니다.");
		}
		return result.getResult();
	}
    
    // 회사관리
    @PostMapping("/getCompanyList")
    @ResponseBody
    public Map<String, Object> getCompanyList(@RequestBody CompanyRequest companyRequest) {
    	
        Result result = new Result();
        try {
            result.setData("dma_totalCnt", commonService.getCompanyCnt(companyRequest.getDma_search()));
            result.setData("dlt_company", commonService.getCompanyList(companyRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "회사 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveCompanyList")
    @ResponseBody
	public Map<String, Object> saveCompanyList(@RequestBody SaveCompanyRequest saveComapnyRequest) {
		Result result = new Result();
		try {
            result.setData("dlt_company",commonService.saveCompanyList(saveComapnyRequest.getDlt_company()));
            result.setStatus(result.STATUS_SUCESS);
		} catch (Exception ex) {
			ex.printStackTrace();
			result.setMsg(result.STATUS_ERROR, "회사 저장 도중 오류가 발생하였습니다.");
		}
		return result.getResult();
	}

    // 공지사항
    @PostMapping("/getNoticeList")
    @ResponseBody
    public Map<String, Object> getNoticeList(@RequestBody CommonCodeRequestDto.NoticeRequest noticeRequest) {

        Result result = new Result();
        try {
            result.setData("dma_totalCnt", commonService.getNoticeCnt(noticeRequest.getDma_search()));
            result.setData("dlt_notice", commonService.getNoticeList(noticeRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "공지사항 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 공지사항 상세
    @PostMapping("/getNoticeDtl")
    @ResponseBody
    public Map<String, Object> getNoticeDtl(@RequestBody CommonCodeRequestDto.NoticeRequest noticeRequest) {

        Result result = new Result();
        try {
            result.setData("dma_notice", commonService.getNoticeDtl(noticeRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "공지사항 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }
    
    // 공지사항 저장
    @PostMapping("/saveNotice")
    @ResponseBody
    public Map<String, Object> saveNotice(@RequestBody SaveNoticeRequest saveNoticeRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        saveNoticeRequest.getDma_notice().setBoardWriter(user.getUsername());
        try {
            result.setData("result", commonService.saveNotice(saveNoticeRequest.getDma_notice()));
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "공지사항 저장 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 공지사항 삭제
    @PostMapping("/saveNoticeDelete")
    @ResponseBody
    public Map<String, Object> saveNoticeDelete(@RequestBody SaveNoticeRequest saveNoticeRequest) {
        Result result = new Result();
        try {
            result.setData("result", commonService.saveNoticeDelete(saveNoticeRequest.getDma_notice()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "공지사항 삭제 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 공지사항 - 엑셀 다운로드
    @PostMapping("/getNoticeListForExcel")
    @ResponseBody
    public Map<String, Object> getNoticeListForExcel(@RequestBody CommonCodeRequestDto.NoticeRequest noticeRequest) {

        Result result = new Result();
        try {
            result.setData("dlt_excelNotice", commonService.getNoticeListForExcel(noticeRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "공지사항 리스트 엑셀 다운로드 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 협력사 관리
    @PostMapping("/getPartnerList")
    @ResponseBody
    public Map<String, Object> getPartnerList(@RequestBody ConPartnerRequest conPartnerRequest) {

        Result result = new Result();
        try {
            result.setData("dma_totalCnt", commonService.getPartnerCnt(conPartnerRequest.getDma_search()));
            result.setData("dlt_partner", commonService.getPartnerList(conPartnerRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "협력사 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 협력사 관리 - 엑셀 다운로드
    @PostMapping("/getPartnerListForExcel")
    @ResponseBody
    public Map<String, Object> getPartnerListForExcel(@RequestBody ConPartnerRequest conPartnerRequest) {

        Result result = new Result();
        try {
            result.setData("dlt_excelPartner", commonService.getPartnerListForExcel(conPartnerRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "협력사 리스트 엑셀 다운로드 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/savePartnerList")
    @ResponseBody
    public Map<String, Object> savePartnerList(@RequestBody SaveConPartnerRequest saveConPartnerRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_partner", commonService.savePartnerList(saveConPartnerRequest.getDlt_partner()));
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "협력사 저장 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getContInfoList")
    @ResponseBody
    public Map<String, Object> getContInfoList(@RequestBody BidRequest.BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_contInfoList", commonService.getContInfoList(bidSearchRequest.getDma_search()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "계약사 정보를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();

    }

    @PostMapping("/getEmpInfoList")
    @ResponseBody
    public Map<String,Object> getEmpInfoList(@RequestBody BidRequest.BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_empInfoList", commonService.getEmpInfoList(bidSearchRequest.getDma_search()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "사원 정보를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    /**
     * 공통 코드 데이터를 조회한다.
     *
     * @date 2017.12.22
     * @param param {dma_commonCode : {GRP_CD:"02,01", DATA_PREFIX:"dlt_code"}}
     * @author Inswave Systems
     * @example
     */
    @PostMapping("/selectCodeList")
    @ResponseBody
    public Map<String, Object> selectCodeList(@RequestBody Map<String, Object> param) {
    	log.info("selectCodeList param =" + param);
        Result result = new Result();
        Map commonCode;
        String GRP_CD;
        String dataIdPrefix;
        String[] selectCodeList;
        try {
            commonCode = (Map) param.get("dma_commonCode");
            GRP_CD = (String) commonCode.get("GRP_CD");
            dataIdPrefix = (String) commonCode.get("DATA_PREFIX");

            if (dataIdPrefix == null) {
                dataIdPrefix = "dlt_commonCode_";
            }
            selectCodeList = GRP_CD.split(",");
            commonCode.put("CODE", selectCodeList);

            List codeList = commonService.selectCodeList(commonCode);

            int size = codeList.size();
            String preCode = "";
            List codeGrpList = null;
            for (int i = 0; i < size; i++) {
                Map codeMap = (Map) codeList.remove(0);
                String grp_cd = (String) codeMap.get("GRP_CD");
                if (!preCode.equals(grp_cd)) {
                    if (codeGrpList != null) {
                        result.setData(dataIdPrefix + preCode, codeGrpList);
                    }
                    preCode = grp_cd;
                    codeGrpList = new ArrayList();
                    codeGrpList.add(codeMap);
                } else {
                    codeGrpList.add(codeMap);
                }

                if (i == size - 1) {
                    result.setData(dataIdPrefix + preCode, codeGrpList);
                }
            }

            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "공통코드 조회중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/selectElecCommonCodeList")
    @ResponseBody
    public Map<String, Object> selectElecCommonCodeList(@RequestBody Map<String, Object> param) {
    	log.info("selectElecCommonCodeList param =" + param);
        Result result = new Result();
        Map commonCode;
        String GRP_CD;
        String dataIdPrefix;
        String[] selectCodeList;
        try {
            commonCode = (Map) param.get("dma_commonCode");
            GRP_CD = (String) commonCode.get("GRP_CD");
            dataIdPrefix = (String) commonCode.get("DATA_PREFIX");

            if (dataIdPrefix == null) {
                dataIdPrefix = "dlt_elecCommonCode_";
            }
            selectCodeList = GRP_CD.split(",");
            commonCode.put("CODE", selectCodeList);

            List codeList = commonService.selectElecCommonCodeList(commonCode);

            int size = codeList.size();
            String preCode = "";
            List codeGrpList = null;
            for (int i = 0; i < size; i++) {
                Map codeMap = (Map) codeList.remove(0);
                String grp_cd = (String) codeMap.get("GRP_CD");
                if (!preCode.equals(grp_cd)) {
                    if (codeGrpList != null) {
                        result.setData(dataIdPrefix + preCode, codeGrpList);
                    }
                    preCode = grp_cd;
                    codeGrpList = new ArrayList();
                    codeGrpList.add(codeMap);
                } else {
                    codeGrpList.add(codeMap);
                }

                if (i == size - 1) {
                    result.setData(dataIdPrefix + preCode, codeGrpList);
                }
            }

            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "공통코드 조회중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getMemberList")
    @ResponseBody
    public Map<String, Object> getMemberList(@RequestBody MemberRequestDto.MemberSearchRequest memberSearchRequest) {

        Result result = new Result();
        try {
            result.setData("dma_totalCnt", commonService.getMemberCnt(memberSearchRequest.getDma_search()));
            result.setData("dlt_member", commonService.getMemberList(memberSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception ex) {
            ex.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "계정 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }
}
