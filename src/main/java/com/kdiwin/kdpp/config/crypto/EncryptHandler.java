package com.kdiwin.kdpp.config.crypto;

import org.springframework.stereotype.Component;

@Component
public class EncryptHandler {
    @Encrypt
    public  <T> T anotationTest(T t){
        return t;
    }
}
