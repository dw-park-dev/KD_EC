package com.kdiwin.kdpp.config.crypto;


import com.kdiwin.kdpp.config.crypto.connection.CryptoConn;
import com.kdiwin.kdpp.config.crypto.dto.EncReqDto;
import com.kdiwin.kdpp.config.crypto.dto.EncResDto;
import com.kdiwin.kdpp.config.crypto.enums.CryptoURLEnum;
import com.kdiwin.kdpp.util.CryptoAes256;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;

import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Aspect
@Component
@Slf4j
@RequiredArgsConstructor
public class  CryptoAspect {
    private final CryptoAes256 crypto;
    private final CryptoConn conn;

    @Pointcut("execution(* com.kdiwin.kdpp..*(..))")
    public void anyControllerMethod() {
    }

    @Pointcut("@annotation(com.kdiwin.kdpp.config.crypto.Encrypt)")
    public void cryptoDtoMethod() {
    }

    @Before("cryptoDtoMethod()")
    public void processCryptoAnnotatedClasses(JoinPoint joinPoint) throws Exception {
        for (Object arg : joinPoint.getArgs()) {
            System.out.println("2 : " + arg);
            if (arg == null) {
                continue;
            }

            if (arg instanceof List<?> list) {
                for (Object item : list) {
                    if (item != null) {
                        handleFields(item);
                    }
                }
                return;
            }
            handleFields(arg);
        }
    }

    @AfterReturning(pointcut = "anyControllerMethod()", returning = "dto")
    public void decryptField(Object dto) throws Exception {
        if (dto instanceof ResponseEntity<?> entity) {
            decryptFields(entity.getBody());
        }
    }


    /// //////////////////////////////////////////////////////////////////////////////////////////////////////////////


    private boolean isCryptoDto(Object dto) {
        return dto.getClass().isAnnotationPresent(CryptoClass.class);
    }

    private void handleFields(Object dto) throws Exception {
        List<String> beforeEnc = new ArrayList<>();

        for (Field field : dto.getClass().getDeclaredFields()) {
            if (field.isAnnotationPresent(Crypto.class) && field.getType().equals(String.class)) {
                field.setAccessible(true);
                String value = (String) field.get(dto);
                if (value != null) {
                    beforeEnc.add(value);
                }
            }
        }

        List<String> resValue = sendCrypto(beforeEnc, 1);

        int i = 0;

        for (Field field : dto.getClass().getDeclaredFields()) {
            if (field.isAnnotationPresent(Crypto.class) && field.getType().equals(String.class)) {
                field.setAccessible(true);
                field.set(dto, resValue.get(i++));
            }
        }
    }

    private void decryptFields(Object dto) throws Exception {
        if (dto == null) {
            return;
        }

        if (dto instanceof List<?> list) {
            for (Object item : list) {
                decryptFields(item);
            }
            return;
        }

        if (!isCryptoDto(dto)) {
            return;
        }

        List<String> beforeDec = new ArrayList<>();

        Field[] fields = dto.getClass().getDeclaredFields();

        for (Field field : fields) {
            if (field.isAnnotationPresent(Crypto.class) && field.getType().equals(String.class)) {
                field.setAccessible(true);

                String value = (String) field.get(dto);
                if (value != null) {
                    beforeDec.add(value);
                }
            }
        }

        List<String> resValue = sendCrypto(beforeDec, 2);

        int i = 0;

        for (Field field : dto.getClass().getDeclaredFields()) {
            if (field.isAnnotationPresent(Crypto.class) && field.getType().equals(String.class)) {
                field.setAccessible(true);
                field.set(dto, resValue.get(i++));
            }
        }
    }

    private List<String> sendCrypto(List<String> beforeEnc, int type) {
        return (List<String>) conn.encSend(
                        CryptoURLEnum.BaseURL.getUrl(),
                        CryptoURLEnum.EncURL.getUrl(),
                        EncResDto.class,
                        new EncReqDto<>(beforeEnc, "KD_SSN", type),
                        false)
                .value();
    }
}


