package com.kdiwin.kdpp.certification.controller;

import com.kdiwin.kdpp.certification.dto.CertRequest.CertPartnerSearchRequest;
import com.kdiwin.kdpp.certification.dto.CertRequest.CertSearchRequest;
import com.kdiwin.kdpp.certification.dto.CertRequest.SaveCertKdListRequest;
import com.kdiwin.kdpp.certification.dto.CertRequest.SaveCertPartnerDtlRequest;
import com.kdiwin.kdpp.certification.dto.CertRequest.SaveCertSignkeyKdRequest;
import com.kdiwin.kdpp.certification.dto.CertRequest.SaveCertSignkeyPartnerRequest;
import com.kdiwin.kdpp.certification.service.CertService;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.util.Result;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@Slf4j
@Controller
@RequiredArgsConstructor
public class CertController {

    private final CertService certService;

    // 공인인증 API
    @PostMapping("/chk_sdr_success")
    public ResponseEntity<String> handleAuthResult(
            @RequestParam("signerDN") String signerDN,
            @RequestParam(value = "certi_dt", required = false) String certiDt
    ) {
        if (certiDt == null || certiDt.isBlank()) {
            certiDt = java.time.LocalDateTime.now().toString();
        }

        String html = """
        <html><body><script>
            // 부모창에 결과 전달
            window.opener.postMessage({
                signerDN: '%s',
                certi_dt: '%s'
            }, "*");

            setTimeout(() => window.close(), 300);
        </script></body></html>
        """.formatted(signerDN, certiDt);

        return ResponseEntity.ok()
                .header("Content-Type", "text/html; charset=UTF-8")
                .body(html);
    }

    // 경동 공인인증등록 - 리스트 조회
    @PostMapping("/api/cert/getCertKdList")
    @ResponseBody
    public Map<String, Object> getCertKdList(@RequestBody CertSearchRequest certSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            certSearchRequest.getDma_search().setEmpNo(user.getUsername());

            result.setData("dma_totalCnt", certService.getCertKdCnt(certSearchRequest.getDma_search()));
            result.setData("dlt_certKd", certService.getCertKdList(certSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "경동 공인인증서 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 경동공인인증등록 - 공인인증서 저장
    @PostMapping("/api/cert/saveCertSignkeyKd")
    @ResponseBody
    public Map<String, Object> saveCertSignkeyKd(@RequestBody SaveCertSignkeyKdRequest saveCertSignkeyKdRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            saveCertSignkeyKdRequest.getDma_certKdReg().setEmpNo(user.getUsername());

            result.setData("result", certService.saveCertSignkeyKd(saveCertSignkeyKdRequest.getDma_certKdReg()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "공인인증서 등록 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 경동공인인증등록 - 공인인증서 사용여부 및 삭제 저장
    @PostMapping("/api/cert/saveCertKdList")
    @ResponseBody
    public Map<String, Object> saveCertKdList(@RequestBody SaveCertKdListRequest saveCertKdListRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        saveCertKdListRequest.getDlt_certKd().forEach(certKdDto -> certKdDto.setEmpNo(user.getUsername()));
        try {
            certService.saveCertKdList(saveCertKdListRequest.getDlt_certKd());
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "공인인증서 사용여부 및 삭제 저장 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 협력사공인인증등록현황 - 리스트 조회
    @PostMapping("/api/cert/getCertPartnerList")
    @ResponseBody
    public Map<String, Object> getCertPartnerList(@RequestBody CertPartnerSearchRequest certPartnerSearchRequest, @AuthenticationPrincipal User user) {

        Result result = new Result();
        try {
            log.info("파라미터 : {}", certPartnerSearchRequest.getDma_search());
//            certPartnerSearchRequest.getDma_search().setPartnerId(user.getPartnerCd());
//            certPartnerSearchRequest.getDma_search().setPartnerClass(user.getLoginType());

            result.setData("dma_totalCnt", certService.getCertPartnerCnt(certPartnerSearchRequest.getDma_search()));
            result.setData("dlt_certPartner", certService.getCertPartnerList(certPartnerSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "협력사 공인인증서 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }


    // 협력사공인인증등록현황 - 엑셀 다운로드용
    @PostMapping("/api/cert/getCertPartnerListForExcel")
    @ResponseBody
    public Map<String, Object> getCertPartnerListForExcel(@RequestBody CertPartnerSearchRequest certPartnerSearchRequest, @AuthenticationPrincipal User user) {

        Result result = new Result();
        try {
//            certPartnerSearchRequest.getDma_search().setPartnerId(user.getPartnerCd());
//            certPartnerSearchRequest.getDma_search().setPartnerClass(user.getLoginType());

            result.setData("dlt_excelCertPartner", certService.getCertPartnerListForExcel(certPartnerSearchRequest.getDma_search()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "협력사 공인인증서 엑셀 다운로드 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 협력사공인인증등록현황, 공인인증등록(협력사) - 상세 리스트 조회
    @PostMapping("/api/cert/getCertPartnerDtl")
    @ResponseBody
    public Map<String, Object> getCertPartnerDtl(@RequestBody CertPartnerSearchRequest certPartnerSearchRequest, @AuthenticationPrincipal User user) {

        Result result = new Result();
        try {
//            log.info("유저 로그인타입 : {}", user.getLoginType());

//            if (user.getLoginType() != null) {
//                certPartnerSearchRequest.getDma_dtlSearch().setPartnerClass(user.getLoginType());
//            }

//            certPartnerSearchRequest.getDma_dtlSearch().setPartnerId(user.getPartnerCd());

            result.setData("dma_totalCntPartner", certService.getCertPartnerDtlCnt(certPartnerSearchRequest.getDma_dtlSearch()));
            result.setData("dlt_certPartnerDtl", certService.getCertPartnerDtl(certPartnerSearchRequest.getDma_dtlSearch()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "협력사 공인인증서 상세 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    // 공인인증등록(협력사) - 공인인증서 저장
    @PostMapping("/api/cert/saveCertSignkeyPartner")
    @ResponseBody
    public Map<String, Object> saveCertSignkeyPartner(@RequestBody SaveCertSignkeyPartnerRequest saveCertSignkeyPartnerRequest, @AuthenticationPrincipal User user) {
        saveCertSignkeyPartnerRequest.getDma_certPartnerReg().setPartnerId(user.getPartnerCd());
        saveCertSignkeyPartnerRequest.getDma_certPartnerReg().setPartnerClass(user.getLoginType());

        Result result = new Result();
        try {
            result.setData("result", certService.saveCertSignkeyPartner(saveCertSignkeyPartnerRequest.getDma_certPartnerReg()));
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "공인인증서 등록 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }


    // 공인인증등록(협력사) - 공인인증서 사용여부 및 삭제 저장
    @PostMapping("/api/cert/saveCertPartnerDtl")
    @ResponseBody
    public Map<String, Object> saveCertPartnerDtl(@RequestBody SaveCertPartnerDtlRequest saveCertPartnerDtlRequest, @AuthenticationPrincipal User user) {

        Result result = new Result();
        try {
            certService.saveCertPartnerDtl(saveCertPartnerDtlRequest.getDlt_certPartnerDtl());
            result.setStatus(result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "공인인증서 사용여부 및 삭제 저장 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }
}
