package com.kdiwin.kdpp.common.controller;

import com.kdiwin.kdpp.common.dto.MailRequestDto;
import com.kdiwin.kdpp.common.service.MailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/mail")
public class MailController {

    private final MailService mailService;

    @PostMapping("/sendCancel")
    public String sendCancelNotification(@RequestBody MailRequestDto mailRequestDto){
        mailService.sendCancelNotification(mailRequestDto);
        
        return "컨트롤러: 메일전송 완료";
    }



}
