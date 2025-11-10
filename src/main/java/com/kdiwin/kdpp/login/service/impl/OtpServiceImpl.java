package com.kdiwin.kdpp.login.service.impl;

import com.kdiwin.kdpp.alimtalk.service.AlimTalkService;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.login.mapper.UserMapper;
import com.kdiwin.kdpp.login.service.OtpService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Random;

@Slf4j
@Service
@RequiredArgsConstructor
public class OtpServiceImpl implements OtpService {
    private final AlimTalkService alimTalkService;

    private final UserMapper userMapper;

    // OTP 코드 유효 시간 (3분)
    private static final long OTP_VALID_DURATION = 3 * 60 * 1000;

    @Override
    public void generateAndSendOtp(String username, String deviceId) {
        // 휴대폰번호 조회
        String dbPhoneNo = userMapper.selectMemberPhoneNo(username);
        if (dbPhoneNo == null || dbPhoneNo.isEmpty()) {
            throw new RuntimeException("휴대폰번호가 존재하지 않습니다.");
        }
        // 전화번호에서 하이픈 제거
        String phoneNo = dbPhoneNo.replaceAll("-", "");

        // Random 객체를 사용하여 5자리 랜덤 인증번호 생성 (00000~99999)
        Random random = new Random();
        String otpCode = String.format("%05d", random.nextInt(100000));  // 인증번호 5자리

        alimTalkService.sendSMS("인증번호 : " + otpCode + "\n - 경동 전자계약입찰 시스템", phoneNo);

        userMapper.insertOTP(username, deviceId, otpCode);
    }

    @Override
    public boolean validateOtp(String username, String deviceId, String otpCode) {
        Integer result = userMapper.validateOtp(username, deviceId, otpCode);
        return result == 1; // 결과가 1이면 OTP 유효
    }

    @Override
    public void updateOtpLastVerifyDay(String username, String deviceId) {
        userMapper.updateOtpLastVerifyDay(username, deviceId);
    }

    @Override
    public boolean isOtpRequired(String username, String deviceId) {
        String today = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));

        Integer result = userMapper.checkOtpRequired(username, deviceId, today);
        log.debug("isOtpRequired result : {}", result);
        // 결과가 null이거나 1이면 true (OTP 필요)
        return result == null || result == 1;
    }
//
//    @Override
//    public void generateAndSendOtp(String username) {
//        // 6자리 랜덤 숫자 생성
//        String otpCode = generateOtpCode();
//
//        // Redis에 OTP 저장 (5분 유효)
//        String redisKey = "OTP:" + username;
//        redisTemplate.opsForValue().set(redisKey, otpCode, OTP_VALID_DURATION, TimeUnit.MILLISECONDS);
//
//        // 사용자 이메일 조회
//        User user = userRepository.findByUsername(username)
//                .orElseThrow(() -> new UsernameNotFoundException("사용자를 찾을 수 없습니다"));
//
//        // 이메일로 OTP 전송
//        sendOtpEmail(user.getEmail(), otpCode);
//
//        log.debug("Generated OTP for user {}: {}", username, otpCode);
//    }
//
//    @Override
//    public boolean validateOtp(String username, String otpCode) {
//        String redisKey = "OTP:" + username;
//        String storedOtp = redisTemplate.opsForValue().get(redisKey);
//
//        if (storedOtp == null) {
//            log.debug("OTP not found or expired for user: {}", username);
//            return false;
//        }
//
//        boolean isValid = storedOtp.equals(otpCode);
//
//        if (isValid) {
//            // 사용된 OTP 삭제
//            redisTemplate.delete(redisKey);
//        }
//
//        return isValid;
//    }
//
//    private String generateOtpCode() {
//        // 6자리 랜덤 숫자 생성
//        Random random = new Random();
//        int code = 100000 + random.nextInt(900000);
//        return String.valueOf(code);
//    }
//
//    private void sendOtpEmail(String email, String otpCode) {
//        try {
//            SimpleMailMessage message = new SimpleMailMessage();
//            message.setTo(email);
//            message.setSubject("[시스템] OTP 인증 코드");
//            message.setText(String.format(
//                    "안녕하세요.\n" +
//                            "OTP 인증 코드는 [%s] 입니다.\n" +
//                            "본 인증 코드는 5분간 유효합니다.", otpCode));
//
//            emailSender.send(message);
//            log.debug("OTP email sent to: {}", email);
//        } catch (Exception e) {
//            log.error("Failed to send OTP email", e);
//            throw new RuntimeException("OTP 이메일 전송 실패");
//        }
//    }


}
