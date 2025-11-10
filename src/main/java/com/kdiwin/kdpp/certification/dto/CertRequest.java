package com.kdiwin.kdpp.certification.dto;

import com.kdiwin.kdpp.domain.dto.CertKdDto;
import com.kdiwin.kdpp.domain.dto.CertPartnerDto;
import com.kdiwin.kdpp.domain.dto.PageDto;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

import java.util.List;

public class CertRequest {
    @Data
    public static class CertSearchRequest {
        private CertRequestsDto dma_search;
    }

    @Data
    @ToString(callSuper=true)
    @EqualsAndHashCode(callSuper = true)
    public static class CertRequestsDto extends PageDto {
        private String companyId;
        private String companyNm;
        private String empNo;
        private String deptCd;
        private String deptNm;
    }

    @Data
    public static class SaveCertSignkeyKdRequest {
        private CertKdDto dma_certKdReg;
    }

    @Data
    public static class SaveCertKdListRequest {
        private List<CertKdDto> dlt_certKd;
    }

    @Data
    public static class CertPartnerSearchRequest {
        private CertPartnerRequestsDto dma_search;
        private CertPartnerRequestsDto dma_dtlSearch;
    }

    @Data
    @ToString(callSuper=true)
    @EqualsAndHashCode(callSuper = true)
    public static class CertPartnerRequestsDto extends PageDto {
        private String partnerId;
        private String partnerNm;
        private String partnerNm2;
        private String partnerClass;
        private String contBiz;

        private String fromDate;
        private String toDate;
        private String regYn;
    }

    @Data
    public static class SaveCertSignkeyPartnerRequest {
        private CertPartnerDto dma_certPartnerReg;
    }

    @Data
    public static class SaveCertPartnerDtlRequest {
        private List<CertPartnerDto> dlt_certPartnerDtl;
    }
}
