package com.kdiwin.kdpp.contract.controller;

import com.kdiwin.kdpp.contract.dto.ContractRequest;
import com.kdiwin.kdpp.contract.service.ContractService;
import com.kdiwin.kdpp.domain.dto.ContGwWrapper;
import com.kdiwin.kdpp.domain.dto.ContRevHistDto;
import com.kdiwin.kdpp.saptoppapi.util.BaseRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.util.ObjectUtils;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@Slf4j
@RestController
@RequiredArgsConstructor
public class ContractApiController {

    private final ContractService contractService;

    @Value("${api.key.groupware.cont}")
    private String groupwareContKey;

    /**
     * 계약 정보 저장 API
     */
    @PostMapping("/ec/contract/saveCont")
    public ResponseEntity<?> saveKesContract(
            @RequestHeader(value = "apiKey") String apiKey,
            @RequestBody ContGwWrapper<List<ContRevHistDto>> contRevHistDtoList) {

        log.info("받은 파라미터 : {}", contRevHistDtoList);

        // API 키 검증
        if (ObjectUtils.isEmpty(apiKey) || !groupwareContKey.equals(apiKey)) {
            return BaseRes.fail(
                    String.valueOf(HttpStatus.UNAUTHORIZED.value())
                    ,"Key is invalid or expired."
            );
        }

        // 요청 데이터 검증
        if (ObjectUtils.isEmpty(contRevHistDtoList.getBody())) {
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "요청 데이터가 없습니다."
            );
        }

        // 최대 처리 건수 제한 (성능 고려)
        if (contRevHistDtoList.getBody().size() > 50) {
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "최대 50건까지만 처리 가능합니다."
            );
        }

        // 각 항목별 필수 필드 검증
        for (int i = 0; i < contRevHistDtoList.getBody().size(); i++) {
            ContRevHistDto contRevHistDto = contRevHistDtoList.getBody().get(i);

            if (ObjectUtils.isEmpty(contRevHistDto.getReqDocNo()) ||
                    ObjectUtils.isEmpty(contRevHistDto.getReqDocName()) ||
                    ObjectUtils.isEmpty(contRevHistDto.getReqDocUrl()) ||
                    ObjectUtils.isEmpty(contRevHistDto.getReqComp()) ||
                    ObjectUtils.isEmpty(contRevHistDto.getReqDept()) ||
                    ObjectUtils.isEmpty(contRevHistDto.getReqName()) ||
                    ObjectUtils.isEmpty(contRevHistDto.getReqDate()) ||
                    ObjectUtils.isEmpty(contRevHistDto.getLicenseType())) {

                return BaseRes.fail(
                        String.valueOf(HttpStatus.BAD_REQUEST.value())
                        , String.format("%d번째 항목의 필수 필드가 누락되었습니다. (문서번호: %s)",
                                i + 1, contRevHistDto.getReqDocNo() != null ? contRevHistDto.getReqDocNo() : "없음")
                );
            }
        }

        try {
            log.info("[INFO] saveKesContract: Processing {} contracts", contRevHistDtoList.getBody().size());
            return BaseRes.success(contractService.saveKesContract(contRevHistDtoList.getBody()));

        } catch (DuplicateKeyException e) {
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "중복된 문서번호입니다."
            );


        } catch (IllegalArgumentException e) {
            log.error("[ERROR] saveKesContract: Invalid argument: {}", e.getMessage());
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "잘못된 요청 데이터입니다: " + e.getMessage()
            );
        } catch (Exception e) {
            log.error("[ERROR] saveKesContract: Unexpected error occurred", e);
            return BaseRes.fail(
                    String.valueOf(HttpStatus.INTERNAL_SERVER_ERROR.value())
                    , "계약 정보 저장 중 오류가 발생했습니다."
            );
        }
    }

    /**
     * 계약 검토 중 상태 업데이트 API
     */
    @PostMapping("/ec/contract/updateCont")
    public ResponseEntity<?> updateContract(
            @RequestHeader(value = "apiKey") String apiKey,
            @RequestBody ContGwWrapper<List<ContRevHistDto>> contRevHistDtoList) {

        // API 키 검증
        if (ObjectUtils.isEmpty(apiKey) || !groupwareContKey.equals(apiKey)) {
            log.warn("[WARN] Invalid API key provided for updateReview: {}", apiKey);
            return BaseRes.fail(
                    String.valueOf(HttpStatus.UNAUTHORIZED.value())
                    ,"Key is invalid or expired."
            );
        }

        // 요청 데이터 검증
        if (ObjectUtils.isEmpty(contRevHistDtoList.getBody())) {
            log.error("[ERROR] updateContractReview: Request body is empty");
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "요청 데이터가 없습니다."
            );
        }

        // 최대 처리 건수 제한
        if (contRevHistDtoList.getBody().size() > 50) {
            log.error("[ERROR] updateContractReview: Request body size exceeds limit: {}", contRevHistDtoList.getBody().size());
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "최대 50건까지만 처리 가능합니다."
            );
        }

        // 각 항목별 검토 필수 필드 검증
        for (int i = 0; i < contRevHistDtoList.getBody().size(); i++) {
            ContRevHistDto contRevHistDto = contRevHistDtoList.getBody().get(i);

            if (ObjectUtils.isEmpty(contRevHistDto.getReqDocNo()) ||
                    ObjectUtils.isEmpty(contRevHistDto.getMngName()) ||
                    ObjectUtils.isEmpty(contRevHistDto.getMngDate())) {

                log.error("[ERROR] updateContractReview: Required review fields are missing in item {}: {}",
                        i, contRevHistDto.getReqDocNo());
                return BaseRes.fail(
                        String.valueOf(HttpStatus.BAD_REQUEST.value())
                        , String.format("%d번째 항목의 필수 필드가 누락되었습니다. (문서번호: %s)",
                                i + 1, contRevHistDto.getReqDocNo() != null ? contRevHistDto.getReqDocNo() : "없음")
                );
            }
        }

        try {
            log.info("[INFO] updateContractReview: Processing {} contract reviews", contRevHistDtoList.getBody().size());
            return BaseRes.success(contractService.updateKesContract(contRevHistDtoList.getBody()));

        } catch (IllegalArgumentException e) {
            log.error("[ERROR] updateContractReview: Invalid argument: {}", e.getMessage());
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "잘못된 요청 데이터입니다: " + e.getMessage()
            );
        } catch (Exception e) {
            log.error("[ERROR] updateContractReview: Unexpected error occurred", e);
            return BaseRes.fail(
                    String.valueOf(HttpStatus.INTERNAL_SERVER_ERROR.value())
                    , "검토 정보 업데이트 중 오류가 발생했습니다."
            );
        }
    }

    /**
     * 계약 회신 정보 업데이트 API
     */
    @PostMapping("/ec/contract/updateReply")
    public ResponseEntity<?> updateContractReply(
            @RequestHeader(value = "apiKey") String apiKey,
            @RequestBody ContGwWrapper<List<ContRevHistDto>> contRevHistDtoList) {

        // API 키 검증
        if (ObjectUtils.isEmpty(apiKey) || !groupwareContKey.equals(apiKey)) {
            log.warn("[WARN] Invalid API key provided for updateReview: {}", apiKey);
            return BaseRes.fail(
                    String.valueOf(HttpStatus.UNAUTHORIZED.value())
                    ,"Key is invalid or expired."
            );
        }

        // 요청 데이터 검증
        if (ObjectUtils.isEmpty(contRevHistDtoList.getBody())) {
            log.error("[ERROR] updateContractReview: Request body is empty");
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "요청 데이터가 없습니다."
            );
        }

        // 최대 처리 건수 제한
        if (contRevHistDtoList.getBody().size() > 50) {
            log.error("[ERROR] updateContractReview: Request body size exceeds limit: {}", contRevHistDtoList.getBody().size());
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "최대 50건까지만 처리 가능합니다."
            );
        }

        // 각 항목별 회신 필수 필드 검증
        for (int i = 0; i < contRevHistDtoList.getBody().size(); i++) {
            ContRevHistDto contRevHistDto = contRevHistDtoList.getBody().get(i);

            if (ObjectUtils.isEmpty(contRevHistDto.getReqDocNo()) ||
                    ObjectUtils.isEmpty(contRevHistDto.getReplyDate()) ||
                    ObjectUtils.isEmpty(contRevHistDto.getReplyDocNo()) ||
                    ObjectUtils.isEmpty(contRevHistDto.getReplyDocUrl())) {

                log.error("[ERROR] updateContractReply: Required reply fields are missing in item {}: {}",
                        i, contRevHistDto.getReqDocNo());
                return BaseRes.fail(
                        String.valueOf(HttpStatus.BAD_REQUEST.value())
                        , String.format("%d번째 항목의 회신 필수 필드가 누락되었습니다. (문서번호: %s)",
                                i + 1, contRevHistDto.getReqDocNo() != null ? contRevHistDto.getReqDocNo() : "없음")
                );
            }
        }

        try {
            log.info("[INFO] updateContractReply: Processing {} contract replies", contRevHistDtoList.getBody().size());
            return BaseRes.success(contractService.updateKesReply(contRevHistDtoList.getBody()));

        } catch (IllegalArgumentException e) {
            log.error("[ERROR] updateContractReply: Invalid argument: {}", e.getMessage());
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "잘못된 요청 데이터입니다: " + e.getMessage()
            );
        } catch (Exception e) {
            log.error("[ERROR] updateContractReply: Unexpected error occurred", e);
            return BaseRes.fail(
                    String.valueOf(HttpStatus.INTERNAL_SERVER_ERROR.value())
                    , "회신 정보 업데이트 중 오류가 발생했습니다."
            );
        }
    }

    /**
     * 계약서 정보 조회
     */
    @PostMapping("/ec/contract/getKesContract")
    public ResponseEntity<?> getKesContract(@RequestHeader(value = "apiKey") String apiKey,
                                            @RequestBody ContractRequest.ContKesRequestDto requestDto) {

        if (ObjectUtils.isEmpty(apiKey) || !groupwareContKey.equals(apiKey)) {
            return BaseRes.fail(
                    String.valueOf(HttpStatus.UNAUTHORIZED.value())
                    ,"Key is invalid or expired."
            );
        }

        // 요청 데이터 검증
        if (ObjectUtils.isEmpty(requestDto.getReqDocNo())) {
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "reqDocNo is required"
            );
        }

        try {
            return BaseRes.success(contractService.getKesContract(requestDto));
        } catch (NullPointerException e) {
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "조회된 데이터가 없습니다.: " + e.getMessage()
            );
        } catch (IllegalArgumentException e) {
            return BaseRes.fail(
                    String.valueOf(HttpStatus.BAD_REQUEST.value())
                    , "잘못된 요청 데이터입니다: " + e.getMessage()
            );
        } catch (Exception e) {
            return BaseRes.fail(
                    String.valueOf(HttpStatus.INTERNAL_SERVER_ERROR.value())
                    , "계약서 조회 중 오류 발생"
            );
        }
    }
}