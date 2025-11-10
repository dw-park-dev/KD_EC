package com.kdiwin.kdpp.login.service;

public interface OtpService {
    boolean isOtpRequired(String username, String deviceId);
    void generateAndSendOtp(String username, String deviceId);
    boolean validateOtp(String username, String deviceId, String otpCode);

    void updateOtpLastVerifyDay(String username, String deviceId);

}
