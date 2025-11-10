package com.kdiwin.kdpp.certification.service.impl;

import com.kdiwin.kdpp.certification.dto.CertRequest.CertPartnerRequestsDto;
import com.kdiwin.kdpp.certification.dto.CertRequest.CertRequestsDto;
import com.kdiwin.kdpp.certification.mapper.CertMapper;
import com.kdiwin.kdpp.certification.service.CertService;
import com.kdiwin.kdpp.domain.dto.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class CertServiceImpl implements CertService {

    private final CertMapper certMapper;

    // 경동공인인증등록 - 리스트 CNT
    @Override
    public Map getCertKdCnt(CertRequestsDto dma_search) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", certMapper.selectCertKdCnt(dma_search));
        return map;
    }

    // 경동공인인증등록 - 리스트 조회
    @Override
    public List<CertKdDto> getCertKdList(CertRequestsDto dma_search) {
        return certMapper.selectCertKdList(dma_search);
    }

    // 경동공인인증등록 - 공인인증서 저장
    @Override
    @Transactional
    public Map saveCertSignkeyKd(CertKdDto dma_certKdReg) {
        Map result = new HashMap();

        // 중복 체크
        int count = certMapper.countKdCertSignKey(dma_certKdReg);

        if (count > 0) {
            log.info("중복된 공인인증키 : {}", dma_certKdReg.getSignkeyKd());
            result.put("MESSAGE", "이미 등록된 공인인증서입니다.");
        } else {
            log.info("공인인증 저장 시작 : {}", dma_certKdReg);
            certMapper.insertCertSignkeyKd(dma_certKdReg);
            result.put("STATUS", "S");
            result.put("MESSAGE", "공인인증서가 정상적으로 등록되었습니다. 사용 여부를 체크하고 저장해주세요.");
        }

        return result;
    }

    // 경동공인인증등록 - 사용여부 및 삭제 저장
    @Override
    @Transactional
    public void saveCertKdList(List<CertKdDto> certKdDtoList) {
        for (CertKdDto certKdDto : certKdDtoList) {
            certMapper.updateCertKd(certKdDto);
        }
    }

    // 협력사공인인증등록현황 - 리스트 CNT
    @Override
    public Map getCertPartnerCnt(CertPartnerRequestsDto dma_search) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", certMapper.selectCertPartnerCnt(dma_search));
        return map;
    }

    // 협력사공인인증등록현황 - 리스트 조회
    @Override
    public List<CertPartnerDto> getCertPartnerList(CertPartnerRequestsDto dma_search) {
        return certMapper.selectCertPartnerList(dma_search);
    }

    @Override
    public Map getCertPartnerDtlCnt(CertPartnerRequestsDto dma_search) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", certMapper.selectCertPartnerDtlCnt(dma_search));
        return map;
    }

    // 협력사공인인증등록현황 - 상세 리스트
    @Override
    public List<CertPartnerDto> getCertPartnerDtl(CertPartnerRequestsDto dma_search) {
        return certMapper.selectCertPartnerDtl(dma_search);
    }

    // 협력사공인인증등록현황 - 엑셀 다운로드
    @Override
    public List<CertPartnerDto> getCertPartnerListForExcel(CertPartnerRequestsDto dma_search) {
        return certMapper.selectCertPartnerListForExcel(dma_search);
    }

    // 협력사공인인증등록현황 - 공인인증서 저장
    @Override
    @Transactional
    public Map saveCertSignkeyPartner(CertPartnerDto dma_certPartnerReg) {
        Map result = new HashMap();

        // 중복 체크
        int count = certMapper.countPartnerCertSignKey(dma_certPartnerReg);

        if (count > 0) {
            log.info("중복된 공인인증키 : {}", dma_certPartnerReg.getSignkeyKd());
            result.put("MESSAGE", "이미 등록된 공인인증서입니다.");
        } else {
            log.info("공인인증 저장 시작 : {}", dma_certPartnerReg);
            certMapper.insertCertSignkeyPartner(dma_certPartnerReg);
            result.put("STATUS", "S");
            result.put("MESSAGE", "공인인증서가 정상적으로 등록되었습니다. 사용 여부를 체크하고 저장해주세요.");
        }

        return result;
    }

    // 협력사공인인증등록현황 - 사용여부 및 삭제 저장
    @Override
    @Transactional
    public void saveCertPartnerDtl(List<CertPartnerDto> certPartnerDtoList) {
        for (CertPartnerDto certPartnerDto : certPartnerDtoList) {
            certMapper.updateCertPartnerDtl(certPartnerDto);
        }
    }
}
