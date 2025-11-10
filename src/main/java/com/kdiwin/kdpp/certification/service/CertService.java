package com.kdiwin.kdpp.certification.service;

import com.kdiwin.kdpp.certification.dto.CertRequest.*;
import com.kdiwin.kdpp.domain.dto.*;

import java.util.List;
import java.util.Map;

public interface CertService {
    // 경동 공인인증등록
    Map getCertKdCnt(CertRequestsDto dma_search);
    List<CertKdDto> getCertKdList(CertRequestsDto dma_search);
    Map saveCertSignkeyKd(CertKdDto dma_certKdReg);
    void saveCertKdList(List<CertKdDto> certKdDtoList);

    // 협력사공인인증등록현황
    Map getCertPartnerCnt(CertPartnerRequestsDto dma_search);
    List<CertPartnerDto> getCertPartnerList(CertPartnerRequestsDto dma_search);
    Map getCertPartnerDtlCnt(CertPartnerRequestsDto dma_search);
    List<CertPartnerDto> getCertPartnerDtl(CertPartnerRequestsDto dma_search);
    List<CertPartnerDto> getCertPartnerListForExcel(CertPartnerRequestsDto dma_search);

    // 공인인증등록(협력사)
    Map saveCertSignkeyPartner(CertPartnerDto dma_certPartnerReg);
    void saveCertPartnerDtl(List<CertPartnerDto> certPartnerDtoList);
}
