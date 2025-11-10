package com.kdiwin.kdpp.alimtalk.module;

import com.kdiwin.kdpp.alimtalk.connection.AlimTalkConnection;
import com.kdiwin.kdpp.alimtalk.dto.req.AlimTalkSmsReqDto;
import com.kdiwin.kdpp.alimtalk.dto.res.AlimTalkResDto;
import com.kdiwin.kdpp.alimtalk.enums.AlimTalkURLEnum;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import javax.annotation.PostConstruct;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Component
@Slf4j
@RequiredArgsConstructor
public class AlimTalkModule {
    private final AlimTalkConnection connection;
    private static AlimTalkURLEnum urlEnum;


    @PostConstruct
    public void init() {
            urlEnum = AlimTalkURLEnum.BaseURL;
    }

    public AlimTalkResDto sendSMS(
            String msg, String phone, String maktx
    ) {
        AlimTalkResDto alimTalkResDto = null;
        AlimTalkURLEnum sendSms;

        if (msg.getBytes(StandardCharsets.UTF_8).length < 88) {
            sendSms = AlimTalkURLEnum.SendSms;
        } else {
            sendSms = AlimTalkURLEnum.SendMms;
        }

        String random = String.format("%s", UUID.randomUUID().toString().replace("-", "").substring(0, 30));

        AlimTalkSmsReqDto dto = AlimTalkSmsReqDto.builder()
                .callback("15881144")
                .campaignId("")
                .agency(AlimTalkSmsReqDto.Agency.builder()
                        .kisaOrigCode("")
                        .rcsAgencyId("")
                        .rcsAgencyKey("")
                        .build())
                .resvYn("")
                .resvReqDt("")
                .deptCode("")
                .msg(msg)
                .recvInfoLst(List.of(AlimTalkSmsReqDto.RecvInfoLst.builder()
                        .cliKey(random)
                        .phone(phone)
                        .mergeData(AlimTalkSmsReqDto.MergeData.builder()
                                .maktx(maktx)
                                .build())
                        .build()))
                .fbInfoLst(new ArrayList<>())
                .build();

        try {
            alimTalkResDto = connection.sendToAlimTalkPost(urlEnum, sendSms, AlimTalkResDto.class, dto);
        } catch (WebClientResponseException e) {
            log.error(e.getResponseBodyAsString(StandardCharsets.UTF_8));
        }

        return alimTalkResDto;
    }

    public AlimTalkResDto sendSMS(
            String msg, String phone
    ) {
        AlimTalkURLEnum sendSms;
        AlimTalkResDto alimTalkResDto = null;

        if (msg.getBytes(StandardCharsets.UTF_8).length < 88) {
            sendSms = AlimTalkURLEnum.SendSms;
        } else {
            sendSms = AlimTalkURLEnum.SendMms;
        }

        String clock = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmmssSSS"));
        String random = String.format("%s%s", clock, UUID.randomUUID().toString().replace("-", "")).substring(0, 30);

        AlimTalkSmsReqDto dto = AlimTalkSmsReqDto.builder()
                .callback("15881144")
                .campaignId("")
                .agency(AlimTalkSmsReqDto.Agency.builder()
                        .kisaOrigCode("")
                        .rcsAgencyId("")
                        .rcsAgencyKey("")
                        .build())
                .resvYn("")
                .resvReqDt("")
                .deptCode("")
                .msg(msg)
                .recvInfoLst(List.of(AlimTalkSmsReqDto.RecvInfoLst.builder()
                        .cliKey(random)
                        .phone(phone)
                        .mergeData(AlimTalkSmsReqDto.MergeData.builder()
                                .maktx("")
                                .build())
                        .build()))
                .fbInfoLst(new ArrayList<>())
                .build();

        try {
            alimTalkResDto = connection.sendToAlimTalkPost(urlEnum, sendSms, AlimTalkResDto.class, dto);
        } catch (WebClientResponseException e) {
            log.error(e.getResponseBodyAsString(StandardCharsets.UTF_8));
        }

        return alimTalkResDto;
    }


}
