package com.kdiwin.kdpp.alimtalk.service;

import com.kdiwin.kdpp.alimtalk.dto.res.AlimTalkResDto;
import com.kdiwin.kdpp.alimtalk.module.AlimTalkModule;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AlimTalkService {
    private final AlimTalkModule module;


    public AlimTalkResDto sendSMS(String msg, String phone, String maktx) {
        return module.sendSMS(msg, phone, maktx);
    }


    /**
     * methodName : sendSMS
     * author : 류과장
     * description :
     * 문자전송 함수
     * @param msg       보낼메세지
     * @param phone     받는사람 전화번호
     * @return AlimTalkResDto
     */
    public AlimTalkResDto sendSMS(String msg, String phone) {
        return module.sendSMS(msg, phone);
    }
}
