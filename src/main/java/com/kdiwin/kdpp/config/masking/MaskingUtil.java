package com.kdiwin.kdpp.config.masking;


import org.springframework.stereotype.Component;

@Component
public class MaskingUtil {

    public static String maskName(String name) {
        if (name == null || name.length() <= 1) {
            return name;
        }
        return name.charAt(0) + "*".repeat(name.length() - 1);
    }

    public static String maskEmail(String email) {
        if (email == null || !email.contains("@")) {
            return email;
        }

        String[] parts = email.split("@");
        String id = parts[0];
        String domain = parts[1];

        String maskedId = id.substring(0, Math.min(3, id.length()))
                + "*".repeat(Math.max(id.length() - 3, 0));

        return maskedId + "@" + domain;
    }

    public static String maskPhoneNumber(String phoneNumber) {
        if (phoneNumber == null || phoneNumber.length() < 10) {
            return phoneNumber;
        }

        String cleanNumber = phoneNumber.replaceAll("[^0-9]", "");
        int length = cleanNumber.length();
        int midStart = (length - 4) / 2;

        return cleanNumber.substring(0, midStart)
                + "****"
                + cleanNumber.substring(midStart + 4);
    }

    public static String maskAddress(String address) {
        if (address == null) {
            return address;
        }

        // 동/호수/번지/층에 있는 숫자(1-3자리)를 마스킹
        return address.replaceAll("(\\d{1,3})(동|호|번지|층)", "***$2");
    }
}