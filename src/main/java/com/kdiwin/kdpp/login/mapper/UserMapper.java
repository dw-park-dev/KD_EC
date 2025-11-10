package com.kdiwin.kdpp.login.mapper;

import com.kdiwin.kdpp.domain.dto.ContPartnerDto;
import com.kdiwin.kdpp.domain.dto.EmployeeDto;
import com.kdiwin.kdpp.login.dto.User;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;
import java.util.Optional;

@Mapper
public interface UserMapper {
    Optional<User> findByUsername(String username);
    List<String> findAuthoritiesByUsername(String username);

    ContPartnerDto findByPartnerCd(@Param("partnerCd") String partnerCd, @Param("loginType") String loginType);
    EmployeeDto findByEmpId(String id);
    void insertMember(User user);
    void insertMemberAuthority(String memberId, String authorityCd);


    void updateOtpLastVerifyDay(@Param("username") String username, @Param("deviceId") String deviceId);

    int updatePasswordWithOTP(@Param("username") String username, @Param("deviceId") String deviceId, @Param("otpCode") String otpCode, @Param("encodedPassword") String encodedPassword);

    boolean isPasswordInitialized(@Param("username") String username);

    void insertOTP(@Param("username") String username, @Param("deviceId") String deviceId, @Param("otpCode") String otpCode);

    Integer checkOtpRequired(@Param("username") String username, @Param("deviceId") String deviceId, @Param("today") String today);

    Integer validateOtp(@Param("username") String username, @Param("deviceId") String deviceId, @Param("otpCode") String otpCode);

    String selectMemberPhoneNo(@Param("username") String username);
}
