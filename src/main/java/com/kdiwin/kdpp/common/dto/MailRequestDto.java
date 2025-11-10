package com.kdiwin.kdpp.common.dto;

import com.kdiwin.kdpp.domain.dto.EmployeeDto;

import lombok.Data;

import java.util.List;

@Data
public class MailRequestDto {
	private String contMsgNo;
	private String name;
	private String chargerId;



}
