package com.kdiwin.kdpp.common.service.impl;

import com.kdiwin.kdpp.common.dto.MailRequestDto;
import com.kdiwin.kdpp.common.dto.MailSendLogDto;
import com.kdiwin.kdpp.common.mapper.MailSendMapper;
import com.kdiwin.kdpp.common.service.MailService;
import com.kdiwin.kdpp.batch.contract.mail.dto.ContractMailDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import javax.mail.MessagingException;
import javax.mail.internet.MimeMessage;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Slf4j
@Service
@RequiredArgsConstructor
public class MailServiceImpl implements MailService {

    private final JavaMailSender mailSender;
    private final MailSendMapper mailSendMapper;

    @Value("${spring.mail.username}")
    private String user;

    @Value("${spring.mail.host}")
    private String mailServer;

    @Value("${custom.mail.url}")
    private String url;

    @Value("${custom.mail.from}")
    private String from;

    @Override
    public void sendCancelNotification(MailRequestDto mailRequestDto) {
        String subject = "[전자계약] 처리 업무가 있습니다.";
        String content = createMailContent(mailRequestDto);
        String to = mailRequestDto.getChargerId();
//        String to = "dw.park@kdiwin.com";

        try {
            sendMail(from, to, subject, content);
            saveMailLog(subject, content, mailServer, user, url, to, from);
            log.info("법무팀 점검 메일 전송 성공 = 제목 : " + subject + ", 내용 : " + content);
        } catch (Exception e) {
            log.error("법무팀 점검 알림 메일 전송 실패 - 수신자: {}, 오류: {}", to, e.getMessage(), e);
            throw new RuntimeException(e);
        }
    }

    @Override
    public void sendContractExpiryNotification(ContractMailDto contractMailDto) {
        String subject = "[전자계약] 처리 업무가 있습니다.";
        String content = createExpiryMailContent(contractMailDto);
        String to = contractMailDto.getEmail();
//        String to = "dw.park@kdiwin.com";

        try {
            sendMail(from, to, subject, content); // HTML 사용 안함
            saveMailLog(subject, content, mailServer, user, url, to, from);
            log.info("계약 만료 메일 전송 성공 = 제목 : " + subject + ", 내용 : " + content);
        } catch (Exception e) {
            log.error("계약 만료 알림 메일 전송 실패 - 수신자: {}, 오류: {}", to, e.getMessage(), e);
            // 예외를 던지지 않고 로그만 남김 (배치 처리 계속 진행)
        }
    }

    private String createMailContent(MailRequestDto mailRequestDto) {
        return "[계약점검]: 계약관리번호: [ " + mailRequestDto.getContMsgNo()
                +  " ] 를 다시 점검하시기 바랍니다. [ 법무팀 ] " + mailRequestDto.getName();
    }

    private String createExpiryMailContent(ContractMailDto item) {
        StringBuilder content = new StringBuilder();

        content.append("[계약종료]: ");
        content.append(item.getContToDay()).append(" 일자 ");
        content.append(item.getCnt()).append(" 건 계약이 있습니다. ");

        if (item.getContMsgNo() != null && !item.getContMsgNo().trim().isEmpty()) {
            content.append("계약번호 : ").append(item.getContMsgNo()).append(", ");
        }

        if (item.getContPartnerId() != null && !item.getContPartnerId().trim().isEmpty()) {
            content.append("업체코드 : ").append(item.getContPartnerId()).append(", ");
        }

        if (item.getContPartnerNm() != null && !item.getContPartnerNm().trim().isEmpty()) {
            content.append("업체명 : ").append(item.getContPartnerNm());
        }

        return content.toString();
    }

    private void sendMail(String from, String to, String subject, String content) throws MessagingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, false, "UTF-8");

        helper.setFrom(from);
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(content, false);

        mailSender.send(message);
    }

    private void saveMailLog(String subject, String content, String mailServer, String user, String url, String toMail, String fromMail) {
        MailSendLogDto mailLog = new MailSendLogDto();
        mailLog.setSubject(subject);
        mailLog.setContent(content);
        mailLog.setSendDate(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy/MM/dd")));
        mailLog.setMailServer(mailServer);
        mailLog.setUserNm(user);
        mailLog.setUrl(url);
        mailLog.setToMail(toMail);
        mailLog.setFromMail(fromMail);
        mailLog.setWDate(LocalDateTime.now());

        mailSendMapper.insertMailLog(mailLog);
    }
}
