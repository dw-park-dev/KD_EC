package com.kdiwin.kdpp.bidding.dto;

import com.kdiwin.kdpp.domain.dto.ContPartnerDto;
import com.kdiwin.kdpp.domain.dto.EmployeeDto;
import lombok.Data;

import java.util.List;


public class BidRequest {
    @Data
    public static class BidSearchRequest {
        private BidSearchRequestDto dma_search;
        private BidSearchRequestDto dma_dtlSearch;
    }

    @Data
    public static class BidSearchRequestDto {
        private String bidMsgNo;
        private String psnr;
        private String bidNo;
        private String bidSts;
        private String bidWay;
        private String bidKind;
        private String dlvCon;
        private String bidCurntPerson;
        private String bidFromDay;
        private String bidToDay;
        private String companyNm;
        private String empNo;
        private String empNm;
        private String partnerClass;
        private String partnerId;
        private String partnerNm;
        private String deptCd;

        // 페이징
        private int currentPage;
        private int pageSize;
        public int getOffset() { return (currentPage - 1) * pageSize;}
    }

    @Data
    public static class BidWinMstRequest {
        private List<BidMstDto> dlt_bidMstList;
    }

    @Data
    public static class BidWinVendRequest {
        private List<BidDtlDto> dlt_bidVendDtlList;
    }

    @Data
    public static class BidRegRequest {
        private BidMstDto dma_bidRegForm;
        private List<BidDtlDto> dlt_bidItemList;
        private List<ContPartnerDto> dlt_bidPartnerList;
        private List<EmployeeDto> dlt_refEmpList;
    }

    @Data
    public static class BidItemRequest {
        private String bidMsgNo;
        private List<BidDtlDto> dlt_bidItemList;
    }

    @Data
    public static class BidItemDescRequest {
        private BidMstDto dma_bidRegForm;
        private BidDtlDto dma_bidItemDesc;
    }

    @Data
    public static class MainSearchRequest {
        private MainBidRequestDto dma_search;
    }

    @Data
    public static class MainBidRequestDto {
        private String empNo;
        private String partnerCd;
        private String loginType;
        private String type;
        private String deptCd;
    }
}
