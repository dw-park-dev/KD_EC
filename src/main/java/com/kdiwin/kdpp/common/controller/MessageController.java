package com.kdiwin.kdpp.common.controller;

import com.kdiwin.kdpp.common.service.MessageService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;

import javax.servlet.http.HttpServletResponse;
import java.util.HashMap;
import java.util.Map;

@Slf4j
@Controller
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;


    @RequestMapping("/message/getLanguagePack/{lang}")
    public void getLanguagePack(@PathVariable("lang") String lang, HttpServletResponse response) {
        try {
            Map param = new HashMap();
            param.put("LANG", lang);
            String msgLang = messageService.getLanguagePack(param);

            response.setContentType("application/javascript");
            response.setCharacterEncoding("utf-8");
            response.getOutputStream().write(msgLang.getBytes("utf-8"));
            response.getOutputStream().flush();
        } catch(Exception ex) {
            ex.printStackTrace();
        }
    }

}
