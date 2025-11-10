package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class ContractDto extends BaseDto{
    private String contMsgNo;
    private String contNo;
    private String contSts;
    private String contStsNm;
    private String contBiz;
    private String contBizNm;
    private String contKind;
    private String contKindNm;
    private String autoRenewYn;
    private String autoAlarmKind;
    private String autoAlarmKindNm;
    private String contSecrty;
    private String contSecrtyNm;
    private String contSubject;
    private String contId;
    private String contIdNm;
    private String contBizNo;
    private String contAddress;
    private String contRep;
    private String contPerson;
    private String contPersonNm;
    private String contCurntPerson;
    private String contCurntPersonNm;
    private String contDept;
    private String contDeptNm;
    private String contDeptTel;
    private String contCenterId;
    private String contPartnerId;
    private String formatPartnerId;
    private String contPartnerNm;
    private String contPartnerAddr;
    private String contPartnerZip;
    private String contPartnerRep;
    private String contPartnerBizNo;
    private String contPartnerTel;
    private String contPartnerHp;
    private String contPartnerFax;
    private String contPartnerBizNm;
    private String contDay;
    private String contFromDay;
    private String contToDay;
    private String formatContDay;
    private String formatContFromDay;
    private String formatContToDay;
    private String signkeyKd;
    private String signKdEmp;
    private String signKdDate;
    private String signKdEmpNm;
    private String signkeyPartner;
    private String signPartner;
    private String signPartnerDate;
    private String formatSignPartnerDate;
    private String signkeyCnclKd;
    private String signKdCnclEmp;
    private String signKdCnclDate;
    private String signkeyCnclPartner;
    private String signCnclPartner;
    private String signCnclPtnrDate;
    private String remark;
    private String deleteYn;
    private String updateId;
    private String updateIdNm;
    private String updateDate;
    private String formatUpdateDate;
    private String createId;
    private String createIdNm;
    private String createDate;
    private String formatCreateDate;
    private String docuYn;

    private String empNo;
    private String partnerYn;

    // 계약완료 권한
    private String confirmYn;

    private String companyNm;
    private String contKdOk;
    private String contPartnerOk;
}
