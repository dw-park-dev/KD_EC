package com.kdiwin.kdpp.login.dto;

import lombok.Data;
import lombok.RequiredArgsConstructor;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "TB_OTP")
@Data
@RequiredArgsConstructor
public class Otp {

    @Id
    @Column(name = "MEMBER_ID")
    private String username;

    @Column(name = "CODE")
    private String code;

}
