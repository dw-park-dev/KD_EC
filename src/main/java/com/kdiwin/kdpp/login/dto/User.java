package com.kdiwin.kdpp.login.dto;

import java.util.Arrays;
import java.util.Collection;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.kdiwin.kdpp.login.service.LoginUtil;

import lombok.Data;

@Data
public class User implements UserDetails {
    private static final long serialVersionUID = 1L;

    private List<GrantedAuthority> authorities;

    public User(String username, String partnerCd, String partnerNm, String memberNm, String deptCd, String deptNm, String companyId, String companyNm, String kdEmpYn, String loginType, String impersonatedBy) {
        this.username = username;
        this.partnerCd = partnerCd;
        this.partnerNm = partnerNm;
        this.memberNm = memberNm;
        this.deptCd = deptCd;
        this.deptNm = deptNm;
        this.companyId = companyId;
        this.companyNm = companyNm;
        this.kdEmpYn = kdEmpYn;
        this.loginType = loginType;
        this.impersonatedBy = impersonatedBy;
        setMainLayoutCd("T");  // 기본값 설정
        setDefaultMainLayoutCd("T");

    }

    public User() {
    }

    private String username;
    private String loginPwd;
    private String memberNm;
    private String phoneNo;
    private String partnerCd;
    private String partnerNm;
    private String deptCd;
    private String deptNm;
    private String companyId;
    private String companyNm;
    private String joinStatusCd;
    private String delYn;
    private String kdEmpYn;
    private String mainLayoutCd;
    private String createBy;
    private String lastUpdateBy;
    private String loginType;
    private String email;           // MyBatis mapper에서 사용
    private String password;        // MyBatis mapper에서 사용 (loginPwd와 매핑)

    // 대행처리 기능
    private String impersonatedBy;      // 대리처리를 수행한 사용자

    @Value("${main.setting.default.layout}")
    private String defaultMainLayoutCd;

    public void setMainLayoutCd(String mainLayoutCd) {
        if (mainLayoutCd == null || mainLayoutCd.equals("")) {
            this.mainLayoutCd = this.defaultMainLayoutCd;
        } else {
            this.mainLayoutCd = mainLayoutCd;
        }
    }


    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        if (authorities == null) {
            authorities = LoginUtil.getUserAuthorities(this.username);

            // 권한이 없는 경우 기본 권한 부여
            if (authorities.isEmpty()) {
                authorities = Arrays.asList(new SimpleGrantedAuthority("ROLE_USER"));
            }
        }
        return authorities;
    }

    public String getAuthoritiesStr() {
        return getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.joining(","));
    }



    @Override
    public String getPassword() {
        return loginPwd != null ? loginPwd : password;
    }

    @Override
    public String getUsername() {
        return username;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return "10".equals(joinStatusCd);
    }

    public Boolean isLogined() {
        return true;
    }
}