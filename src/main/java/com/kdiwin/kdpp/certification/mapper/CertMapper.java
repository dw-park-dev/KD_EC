package com.kdiwin.kdpp.certification.mapper;

import com.kdiwin.kdpp.certification.dto.CertRequest.*;
import com.kdiwin.kdpp.certification.dto.CertRequest.CertRequestsDto;
import com.kdiwin.kdpp.domain.dto.CertKdDto;
import com.kdiwin.kdpp.domain.dto.CertPartnerDto;

import java.util.List;

public interface CertMapper {
    // 경동 공인인증등록
    int selectCertKdCnt(CertRequestsDto certRequestsDto);
    List<CertKdDto> selectCertKdList(CertRequestsDto certRequestsDto);
    void insertCertSignkeyKd(CertKdDto certKdDto);
    void updateCertKd(CertKdDto certKdDto);

    int countKdCertSignKey(CertKdDto certKdDto);

    // 협력사 공인인증등록현황
    int selectCertPartnerCnt(CertPartnerRequestsDto certPartnerRequestsDto);
    List<CertPartnerDto> selectCertPartnerList (CertPartnerRequestsDto certPartnerRequestsDto);
    int selectCertPartnerDtlCnt(CertPartnerRequestsDto certPartnerRequestsDto);
    List<CertPartnerDto> selectCertPartnerDtl (CertPartnerRequestsDto certPartnerRequestsDto);
    List<CertPartnerDto> selectCertPartnerListForExcel(CertPartnerRequestsDto certPartnerRequestsDto);

    // 공인인증등록(협력사)
    void insertCertSignkeyPartner(CertPartnerDto certPartnerDto);
    void updateCertPartnerDtl(CertPartnerDto certPartnerDto);

    int countPartnerCertSignKey(CertPartnerDto certPartnerDto);
}
