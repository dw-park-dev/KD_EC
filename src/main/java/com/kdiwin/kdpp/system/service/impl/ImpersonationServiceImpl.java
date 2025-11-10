package com.kdiwin.kdpp.system.service.impl;

import com.kdiwin.kdpp.config.security.authentication.ImpersonationAuthenticationToken;
import com.kdiwin.kdpp.config.security.TokenProvider;
import com.kdiwin.kdpp.config.security.authentication.RestoreAuthenticationToken;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.system.constant.ImpersonationActionType;
import com.kdiwin.kdpp.system.dto.ImpersonationLogDto;
import com.kdiwin.kdpp.system.service.ImpersonationService;
import com.kdiwin.kdpp.system.service.SystemLogService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.util.Pair;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.Date;

@Slf4j
@Service
@RequiredArgsConstructor
public class ImpersonationServiceImpl implements ImpersonationService {

    private final TokenProvider tokenProvider;
    private final AuthenticationManagerBuilder authenticationManagerBuilder;
    private final SystemLogService systemLogService;


    @Override
    public String impersonate(User user, String targetUserId) {
        log.debug("대행처리 시작 - 대상 사용자: {}, 요청 사용자: {}", targetUserId, user.getUsername());

        try {
            // 1. 대행처리 전용 인증 토큰 생성
            ImpersonationAuthenticationToken authenticationToken =
                    new ImpersonationAuthenticationToken(targetUserId, user.getUsername());

            // 2. 인증 처리
            Authentication authentication =
                    authenticationManagerBuilder.getObject().authenticate(authenticationToken);

            // 3. SecurityContext에 인증 정보 설정
            SecurityContextHolder.getContext().setAuthentication(authentication);

            // 4. 대행처리용 토큰 생성
            Pair<String, Date> tokenAndValidity = tokenProvider.createTokenAndValidity(authentication, user.getUsername());

            // 5. 대행처리 이력 저장
            systemLogService.saveImpersonationLog(
                    ImpersonationLogDto.builder()
                            .impersonatorId(user.getUsername())
                            .targetUserId(targetUserId)
                            .actionType(ImpersonationActionType.LOGIN.name())
                            .build()

            );

            return tokenAndValidity.getFirst();


        } catch (Exception e) {
            log.error("대행처리 중 오류 발생", e);
            throw new RuntimeException("대행처리 로그인 중 오류가 발생했습니다.", e);
        }
    }

    @Override
    public String restore(User user, String originalUser) {
        log.debug("대행처리 복귀 시작 - 원래 사용자: {}", originalUser);

        try {
            // 1. 복귀를 위한 인증 토큰 생성
            RestoreAuthenticationToken authenticationToken = new RestoreAuthenticationToken(originalUser);

            // 2. 인증 처리
            Authentication authentication =
                    authenticationManagerBuilder.getObject().authenticate(authenticationToken);

            // 3. SecurityContext에 인증 정보 설정
            SecurityContextHolder.getContext().setAuthentication(authentication);

            // 4. 일반 토큰 생성 (대행처리 정보 없이)
            Pair<String, Date> tokenAndValidity = tokenProvider.createTokenAndValidity(authentication, null);

            // 5. 대행처리 복귀 이력 저장
            systemLogService.saveImpersonationLog(
                    ImpersonationLogDto.builder()
                            .impersonatorId(originalUser)  // 현재 대행중인 사용자
                            .targetUserId(user.getUsername())                        // 복귀할 원래 사용자
                            .actionType(ImpersonationActionType.RESTORE.name())
                            .build()
            );

            return tokenAndValidity.getFirst();

        } catch (Exception e) {
            log.error("대행처리 복귀 중 오류 발생", e);
            throw new RuntimeException("대행처리 복귀 중 오류가 발생했습니다.", e);
        }
    }

}
