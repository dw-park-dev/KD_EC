package com.kdiwin.kdpp.system.aspect;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.system.annotation.SystemLog;
import com.kdiwin.kdpp.system.entity.SystemLogDto;
import com.kdiwin.kdpp.system.service.SystemLogService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import javax.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;

@Slf4j
@Aspect
@Component
@RequiredArgsConstructor
public class SystemLogAspect {
    private final SystemLogService systemLogService;
    private final ObjectMapper objectMapper;

    private static final String ANONYMOUS = "ANONYMOUS";

    @Around("@annotation(systemLog)")
    public Object logging(ProceedingJoinPoint joinPoint, SystemLog systemLog) throws Throwable {
        HttpServletRequest request = ((ServletRequestAttributes) RequestContextHolder
                .currentRequestAttributes()).getRequest();

        // 사용자 정보 설정
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        if (auth != null && auth.getPrincipal() instanceof UserDetails) {
            User user = (User) auth.getPrincipal();
            String memberId = user.getUsername();

            // 기본 정보 설정
            SystemLogDto.SystemLogDtoBuilder logBuilder = SystemLogDto.builder()
                    .memberId(memberId)
                    .actionTime(LocalDateTime.now())
                    .actionType(systemLog.actionType().name())
//                    .impersonatedBy(user.getImpersonatedBy() == null || "null".equals(user.getImpersonatedBy()) ? null : user.getImpersonatedBy())
                    .requestUri(request.getRequestURI())
                    .ipAddress(getClientIp(request))
                    .browserInfo(request.getHeader("User-Agent"));

            SystemLogDto systemLogDto = logBuilder.build();

            try {
                // 메서드 실행
                Object result = joinPoint.proceed();
                systemLogDto.setStatus("SUCCESS");
                return result;
            } catch (Exception e) {
                systemLogDto.setStatus("FAIL");
                systemLogDto.setErrorMessage(e.getMessage());
                throw e;
            } finally {
                // 비동기로 로그 저장
                systemLogService.saveSystemLog(systemLogDto);
            }
        } else {
            // 인증되지 않은 사용자의 경우
            SystemLogDto.SystemLogDtoBuilder anonymousLogBuilder = SystemLogDto.builder()
                    .memberId(ANONYMOUS)
                    .actionTime(LocalDateTime.now())
                    .actionType(systemLog.actionType().name())
                    .requestUri(request.getRequestURI())
                    .ipAddress(getClientIp(request))
                    .browserInfo(request.getHeader("User-Agent"));

            try {
                Object result = joinPoint.proceed();
                anonymousLogBuilder.status("SUCCESS");
                return result;
            } catch (Exception e) {
                anonymousLogBuilder.status("FAIL")
                        .errorMessage(e.getMessage());
                throw e;
            } finally {
                systemLogService.saveSystemLog(anonymousLogBuilder.build());
            }
        }

    }

    private String getClientIp(HttpServletRequest request) {
        String ip = request.getHeader("X-Forwarded-For");
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("Proxy-Client-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("WL-Proxy-Client-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getRemoteAddr();
        }
        return ip;
    }


}
