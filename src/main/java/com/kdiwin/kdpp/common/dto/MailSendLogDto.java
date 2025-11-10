package com.kdiwin.kdpp.common.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class MailSendLogDto {
	private String subject;
	private String content;
	private String sendDate;
	private String mailServer;
	private String userNm;
	private String url;
	private String toMail;
	private String fromMail;
	private LocalDateTime wDate;
}
