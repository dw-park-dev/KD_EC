package com.kdiwin.kdpp.config.crypto.connection;


import com.kdiwin.kdpp.config.crypto.dto.EncResDto;
import com.kdiwin.kdpp.config.crypto.enums.CryptoURLEnum;
import com.kdiwin.kdpp.config.crypto.exception.CryptoException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.ExchangeStrategies;
import org.springframework.web.reactive.function.client.WebClient;

import javax.annotation.PostConstruct;
import java.util.Map;

@Component
@Slf4j
@RequiredArgsConstructor
public class CryptoConn {
    private WebClient webClient;
    private String accessToken;
    @Value("${crypto.username}")
    private String username;
    @Value("${crypto.password}")
    private String password;

//    @PostConstruct
    public void init() {
        this.webClient =
                WebClient.builder()
                        .defaultHeaders(headers -> {
                            headers.setContentType(MediaType.APPLICATION_JSON);
                        })
                        .exchangeStrategies(ExchangeStrategies.builder()
                                .codecs(configurer -> configurer.defaultCodecs().maxInMemorySize(-1))
                                .build())
                        .build();

        getAccessToken();
    }

    public <T, D> T encSend(String baseUrl, String detailUrl, Class<T> t, D dto, boolean getToken) {
        WebClient.RequestBodySpec requestSpec = webClient.post()
                .uri(baseUrl + detailUrl);

        if (!getToken) {
            requestSpec = requestSpec.header("Authorization", "Bearer " + accessToken);
        }

        T res = requestSpec
                .bodyValue(dto)
                .retrieve()
                .bodyToMono(t)
                .retry(1)
                .block();

        if (res instanceof EncResDto) {
            if (!((EncResDto<?>) res).result()) {
                throw new CryptoException(
                        HttpStatus.INTERNAL_SERVER_ERROR,
                        "복호화실패",
                        ((EncResDto<?>) res).value()
                );
            }
        }

        return res;
    }

    @Scheduled(cron = "0 0 4 * * *")
    public void getAccessToken() {
        accessToken = (String) encSend(
                CryptoURLEnum.BaseURL.getUrl(),
                CryptoURLEnum.TokenURL.getUrl(),
                EncResDto.class,
                Map.of(
                        "username", username,
                        "password", password
                ),
                true
        ).value();
        log.info("accessToken : {}", accessToken);
    }
}
