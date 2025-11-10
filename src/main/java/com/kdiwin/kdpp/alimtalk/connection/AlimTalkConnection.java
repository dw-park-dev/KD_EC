package com.kdiwin.kdpp.alimtalk.connection;


import com.kdiwin.kdpp.alimtalk.dto.req.AuthReq;
import com.kdiwin.kdpp.alimtalk.dto.res.AuthRes;
import com.kdiwin.kdpp.alimtalk.enums.AlimTalkURLEnum;
import com.kdiwin.kdpp.alimtalk.util.SHA512Base64Encoder;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.ExchangeStrategies;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import javax.annotation.PostConstruct;
import java.nio.charset.StandardCharsets;

@Component
@Slf4j
public class AlimTalkConnection {
    private WebClient webClient;
    private String accessToken;
    private String refreshToken;
    private static AlimTalkURLEnum urlEnum;

    @PostConstruct
    public void init() {
        urlEnum = AlimTalkURLEnum.BaseURL;

        this.webClient =
                WebClient.builder()
                        .defaultHeaders(headers -> {
                            headers.setContentType(MediaType.APPLICATION_JSON);
                        })
                        .exchangeStrategies(ExchangeStrategies.builder()
                                .codecs(configurer -> configurer.defaultCodecs().maxInMemorySize(-1))
                                .build())
                        .build();

        try {
            getAuthToken();
        }catch (Exception e) {
            log.error("접속에러 : {}", e.getMessage());
        }
    }

    public <T, D> T sendToAlimTalkGetAuth(AlimTalkURLEnum baseUrl, AlimTalkURLEnum detailUrl, Class<T> t, D dto) {
        return webClient.post()
                .uri(baseUrl.getUrl() + detailUrl.getUrl())
                .bodyValue(dto)
                .retrieve()
                .bodyToMono(t)
                .retry(1)
                .block();
    }

    public <T, D> T sendToAlimTalkPost(AlimTalkURLEnum baseUrl, AlimTalkURLEnum detailUrl, Class<T> t, D dto) {
        return webClient.post()
                .uri(baseUrl.getUrl() + detailUrl.getUrl())
                .headers(headers ->
                        headers.setBearerAuth(accessToken)
                )
                .bodyValue(dto)
                .retrieve()
                .bodyToMono(t)
                .retry(1)
                .block();
    }

    public <T, D> T sendToAlimTalkRefresh(AlimTalkURLEnum baseUrl, AlimTalkURLEnum detailUrl, Class<T> t, D dto) {
        return webClient.put()
                .uri(baseUrl.getUrl() + detailUrl.getUrl())
                .headers(headers ->
                        headers.setBearerAuth(refreshToken)
                )
                .bodyValue(dto)
                .retrieve()
                .bodyToMono(t)
                .retry(1)
                .block();
    }

    private void getAuthToken() {
        AuthRes authRes = null;
        String encrypt = SHA512Base64Encoder.encrypt(String.format("%s.kdnavien", SHA512Base64Encoder.encrypt("15881144kd!@#")));
        AuthReq authReq = new AuthReq("APIqgeyo", encrypt);

        try {
            authRes = sendToAlimTalkGetAuth(urlEnum, AlimTalkURLEnum.GetAuthURL, AuthRes.class, authReq);
        }catch (WebClientResponseException e) {
            log.error("인증에러 : {}", e.getResponseBodyAsString(StandardCharsets.UTF_8));
            throw e;
        }

        accessToken = authRes.getData().getToken();
        refreshToken = authRes.getData().getRefreshToken();
    }

    @Scheduled(fixedDelay = 1000 * 60 * 50)
    public void reissueAccessToken() {

        AuthRes authRes =
                sendToAlimTalkRefresh(urlEnum, AlimTalkURLEnum.GetAuthRefreshURL, AuthRes.class, "");

        accessToken = authRes.getData().getToken();
    }

    @Scheduled(fixedDelay = 1000 * 60 * 60 * 24)
    public void reissueRefreshToken() {
        getAuthToken();
    }
}
