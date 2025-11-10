package com.kdiwin.kdpp.contract.dto;

import com.kdiwin.kdpp.domain.dto.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

import java.util.ArrayList;
import java.util.List;

public class ContractRequest {
    @Data
    public static class ContractSearchRequest {
        private ContractRequestsDto dma_search;
    }

    @Data
    @ToString(callSuper=true)
    @EqualsAndHashCode(callSuper = true)
    public static class ContractRequestsDto extends PageDto {
        private String contMsgNo;
        private String contNo;
        private String contSts;
        private String contKind;
        private String contBiz;
        private String contSubject;
        private String contPerson;
        private String contPartnerId;
        private String contDept;
        private String contFromDay;
        private String contToDay;
        private String contExpDay;
        private String contCenterId;

        private String autoRenewYn;
        private String autoAlarmKind;

        private String partnerId;
        private String partnerNm;
        private String empNo;
        private String deptCd;
        private String month;

        // 일괄등록
        private String contCurntPerson;
        private String contPartnerNm;
        private String contId;
        private String bukrs;
        private String serviceYn;
        private List<String> contPartnerNmList = new ArrayList<>();

        private String listYn;
        private String searchDiv;
    }

    @Data
    public static class SaveContractRequest {
        private ContractDto dma_contReg;
        private List<ContRefDeptDto> dlt_dept;
        private List<ContRefEmpDto> dlt_emp;
    }

    @Data
    public static class LegalCheckRequestDto {
        private String bspCd;
        private String cdInd;
        private String empNo;
    }

    @Data
    public static class SaveContAllCopyRequest {
        private List<ContractDto> dlt_cont;
        private List<ContRefDeptDto> dlt_dept;
        private List<ContRefEmpDto> dlt_emp;
        private List<FileDto> dlt_file;
    }

    @Data
    public static class SaveCertContRequest {
        private List<ContractDto> dlt_cont;
        private ContractDto dma_signReq;
    }

    @Data
    public static class MainSearchRequest{
        private MainContractRequestDto dma_search;
    }

    @Data
    public static class MainContractRequestDto {
        private String empNo;
        private String partnerCd;
        private String loginType;
        private String type;
        private String deptCd;
    }

    @Data
    public static class ContHistSearchRequest{
        private ContRevHistRequestDto dma_search;
    }

    @Data
    @ToString(callSuper=true)
    @EqualsAndHashCode(callSuper = true)
    public static class ContRevHistRequestDto extends PageDto{
        private String contStatus;
        private String reqDept;
        private String licenseName;
        private String reqName;
        private String mngName;
        private String reqFromDate;
        private String reqToDate;
        private String mngFromDate;
        private String mngToDate;
        private String replyFromDate;
        private String replyToDate;
    }

    @Data
    @ToString(callSuper=true)
    @EqualsAndHashCode(callSuper = true)
    public static class ContKesRequestDto extends BaseDto {
        private String reqDocNo;
    }

}
