package com.kdiwin.kdpp.system.controller;

import com.kdiwin.kdpp.system.dto.CommonCodeRequest.*;
import com.kdiwin.kdpp.system.service.CommonCodeService;
import com.kdiwin.kdpp.util.Result;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.Map;

@Slf4j
@Controller
@RequiredArgsConstructor
@RequestMapping("/api/system/commonCode")
public class CommonCodeController {
    private final CommonCodeService commonCodeService;

//    @PostMapping("/getCommonSearchItemList")
//    public @ResponseBody Map<String, Object> getCommonSearchItemList() {
//        Result result = new Result();
//        try {
//            result.setData("dlt_commonSearchItem", commonCodeService.getCommonSearchItemList());
//            result.setStatusMsg(result.STATUS_SUCESS, "공통코드 아이템 리스트가 조회 되었습니다.");
//        } catch (Exception ex) {
//            result.setMsg(result.STATUS_ERROR, "공통코드 아이템 리스트를 가져오는 도중 오류가 발생하였습니다.");
//        }
//        return result.getResult();
//    }
//
//    @PostMapping("/getCommonGroupList")
//    public @ResponseBody Map<String, Object> getCommonGroupList(@RequestBody CommonGroupListRequest commonGroupListRequest) {
//        log.debug("commonGroupListRequest ="+commonGroupListRequest);
//        Result result = new Result();
//        try {
//            result.setData("dlt_commonGrp", commonCodeService.getCommonGroupList(commonGroupListRequest.getDma_search()));
//            result.setStatusMsg(result.STATUS_SUCESS, "공통코드 그룹 리스트가 조회되었습니다.");
//        } catch (Exception ex) {
//            ex.printStackTrace();
//            result.setMsg(result.STATUS_ERROR, "공통코드 그룹 리스트를 가져오는 도중 오류가 발생하였습니다.");
//        }
//        return result.getResult();
//    }
//
//    @PostMapping("/getCommonCodeList")
//    public @ResponseBody Map<String, Object> getCommonCodeList(@RequestBody CommonCodeListRequest commonCodeListRequest) {
//        Result result = new Result();
//        try {
//            result.setData("dlt_commonCode", commonCodeService.getCommonCodeList(commonCodeListRequest.getDma_commonGrp()));
//            result.setStatusMsg(result.STATUS_SUCESS, "공통코드(" + commonCodeListRequest.getDma_commonGrp().getGrpCd() + ") 리스트가 조회되었습니다.");
//        } catch (Exception ex) {
//            ex.printStackTrace();
//            result.setMsg(result.STATUS_ERROR, "공통코드 정보(" + commonCodeListRequest.getDma_commonGrp().getGrpCd() + ")를 가져오는 도중 오류가 발생하였습니다.");
//        }
//        return result.getResult();
//    }
//
//    /**
//	 * saveCommonGrpAll - 공통그룹 리스트 및 하위 코드정보를 등록 수정 삭제 한다.
//	 *
//	 * @date 2017.12.22
//	 * @param {} dlt_commonGrp ( 공통코드그룹 상태인( C,U,D ) 리스트 ), dlt_commonCode ( 공통코드 상태인( C,U,D ) 리스트 )
//	 * @returns mv dlt_result (입력,수정,삭제된 건수 및 상태)
//	 * @author Inswave Systems
//	 * @example
//	 */
//    @PostMapping("/saveCommonGrpAll")
//	public @ResponseBody Map<String, Object> saveCommonGrpAll(@RequestBody SaveCommonGrpAllRequest saveCommonGrpAllRequest) {
//		Result result = new Result();
//		try {
//			Map hash = commonCodeService.saveCodeGrpListAll(saveCommonGrpAllRequest.getDlt_commonGrp(), saveCommonGrpAllRequest.getDlt_commonCode());
//			result.setMsg(result.STATUS_SUCESS,"공통그룹 리스트 및 하위 코드 정보가 저장 되었습니다.", "입력 그룹코드 건수: " + (String) hash.get("ICNT_GRP") + "건  ::  입력 세부코드 건수: " + (String) hash.get("ICNT_CODE")
//							+ "건 :: 수정 그룹코드 건수: " + (String) hash.get("UCNT_GRP") + "건  ::  수정 세부코드 건수: " + (String) hash.get("UCNT_CODE")
//							+ "건  ::  삭제 그룹코드 건수: " + (String) hash.get("DCNT_GRP") + "건  ::  삭제 세부코드 건수: " + (String) hash.get("DCNT_CODE") + "건");
//		} catch (Exception ex) {
//			result.setMsg(result.STATUS_ERROR, "공통그룹 리스트 및 하위 코드 정보 저장 도중 오류가 발생하였습니다.");
//		}
//		return result.getResult();
//	}
//
//	/**
//	 * saveCommonGrp - 공통그룹 리스트를 등록 수정 삭제 한다.
//	 *
//	 * @date 2017.12.22
//	 * @param {} dlt_commonGrp ( 공통코드그룹 상태인( C,U,D ) 리스트 ), dma_search ( 조회조건 )
//	 * @returns mv dlt_result (입력,수정,삭제된 건수 및 상태), dlt_commonGrp ( 공통코드 그룹 리스트 )
//	 * @author Inswave Systems
//	 * @example
//	 */
//    @PostMapping("/saveCommonGrpList")
//	public @ResponseBody Map<String, Object> saveCommonGrpList(@RequestBody SaveCommonGrpListRequest saveCommonGrpListRequest) {
//		log.debug("saveCommonGroupListRequest ="  + saveCommonGrpListRequest);
//		Result result = new Result();
//		try {
//			Map hash = commonCodeService.saveCommonGrpList(saveCommonGrpListRequest.getDlt_commonGrp());
//			result.setData("dma_result", hash);
//			result.setMsg(result.STATUS_SUCESS, "공통 코드 그룹이 저장 되었습니다.", "입력 : " + (String) hash.get("ICNT") + "건, 수정 : " + (String) hash.get("UCNT") + "건, 삭제 : "
//					+ (String) hash.get("DCNT") + "건");
//		} catch (Exception ex) {
//			result.setMsg(result.STATUS_ERROR, "공통 코드 그룹 저장도중 오류가 발생하였습니다.");
//		}
//		return result.getResult();
//	}
//
//	/**
//	 * CommonCodeUpdate - 공통그룹코드 리스트를 등록 수정 삭제 한다.
//	 *
//	 * @date 2017.12.22
//	 * @param {} dlt_commonCode ( 공통코드 상태인( C,U,D ) 리스트 ), dma_commonGrp ( 조회조건 )
//	 * @returns mv dma_result ( 입력,수정,삭제된 건수 및 상태 ), dlt_commonCode ( 공통코드 리스트 )
//	 * @author Inswave Systems
//	 * @example
//	 */
//    @PostMapping("/saveCommonCodeList")
//	public @ResponseBody Map<String, Object> saveCommonCodeList(@RequestBody SaveCommonCodeListRequest saveCommonCodeListRequest) {
//		Result result = new Result();
//		try {
//			Map hash = commonCodeService.saveCommonCodeList(saveCommonCodeListRequest.getDlt_commonCode());
//			result.setData("dma_result", hash);
//			result.setMsg(result.STATUS_SUCESS, "공통 코드가 저장 되었습니다.", "입력 : " + (String) hash.get("ICNT") + "건, 수정 : " + (String) hash.get("UCNT") + "건, 삭제 : "
//					+ (String) hash.get("DCNT") + "건");
//		} catch (Exception ex) {
//			result.setMsg(result.STATUS_ERROR, "공통 코드 저장도중 오류가 발생하였습니다.");
//		}
//		return result.getResult();
//	}


}
