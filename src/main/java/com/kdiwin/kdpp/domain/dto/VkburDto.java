package com.kdiwin.kdpp.domain.dto;

import lombok.Data;

/**
 * 사업장 DTO 
 */
@Data
public class VkburDto {
    private String vkbur;       // 사업장(Sales Office)
    private String vkburNm;     // 사업장명
    private String bukrs;       // 회사 코드
    private String vkorg;		// 판매 조직
    private String kdgrp;       // 고객그룹(?)
}
