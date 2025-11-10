package com.kdiwin.kdpp.alimtalk.util;


import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;

public class SHA512Base64Encoder {

    public static String encrypt(String input) {
        try {
            // SHA-512 해시 생성
            MessageDigest md = MessageDigest.getInstance("SHA-512");
            byte[] sha512Hash = md.digest(input.getBytes(StandardCharsets.UTF_8));

            // Base64 인코딩
            return Base64.getEncoder().encodeToString(sha512Hash);
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("SHA-512 알고리즘을 사용할 수 없습니다.", e);
        }
    }

    public static void main(String[] args) {
        String originalText = "15881144kd!@#";
        String encryptedText = encrypt(originalText);
        System.out.println("암호화 결과: " + encryptedText);
        String realEncryptedText = encrypt(encryptedText+"."+"kdnavien");
        System.out.println("진짜 패스워드 : " + realEncryptedText);
    }
}
