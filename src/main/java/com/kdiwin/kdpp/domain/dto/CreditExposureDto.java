package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class CreditExposureDto extends BaseDto {
    private String e_result;
    private String e_message;
    private String e_zsecamt; //담보설정액
    private String e_creditlimit; //여신한도
    private String e_prepayment; //선수금
    private String e_openItems; //외상매출금
    private String e_openBills; //어음미결액
    private String e_absbtSum; //채권총액
    private String e_openOrderSum; //기주문금액
    private String e_deltaToLimit; //여신사용가능액
    private String e_cmwae; //환종
    
    private String eResult;
    private String eMessage;
    private String eZsecamt; //담보설정액
    private String eCreditlimit; //여신한도
    private String ePrepayment; //선수금
    private String eOpenItems; //외상매출금
    private String eOpenBills; //어음미결액
    private String eAbsbtSum; //채권총액
    private String eOpenOrderSum; //기주문금액
    private String eDeltaToLimit; //여신사용가능액
    private String eCmwae; //환종
}