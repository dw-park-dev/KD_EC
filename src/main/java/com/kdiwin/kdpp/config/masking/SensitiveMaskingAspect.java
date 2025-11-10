package com.kdiwin.kdpp.config.masking;

import com.kdiwin.kdpp.util.Result;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;
import org.springframework.util.ObjectUtils;

import java.lang.reflect.Method;
import java.util.Collection;
import java.util.Map;

@Aspect
@Component
@Slf4j
public class SensitiveMaskingAspect {

    @AfterReturning(pointcut = "@annotation(com.kdiwin.kdpp.config.masking.SensitiveMasking)", returning = "result")
    public void applyMasking(JoinPoint joinPoint, Object result) {
        if (result == null) {
            return;
        }

        // Map 타입(Result.getResult() 반환값) 처리
        if (result instanceof Map<?, ?>) {
            Map<String, Object> resultMap = (Map<String, Object>) result;
            processResultObject(resultMap);
        }
        // 컬렉션인 경우 각 요소에 대해 마스킹 처리
        else if (result instanceof Collection<?>) {
            Collection<?> collection = (Collection<?>) result;
            for (Object item : collection) {
                applyMaskingToObject(item);
            }
        } else {
            // 단일 객체인 경우
            applyMaskingToObject(result);
        }
    }

    /**
     * Map 형태로 반환된 데이터를 처리합니다.
     */
    private void processResultObject(Map<String, Object> resultMap) {
        // resultMap의 각 value에 대해 마스킹 처리
        for (Map.Entry<String, Object> entry : resultMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Result.MESSAGE_KEY는 마스킹 대상이 아니므로 건너뜀
            if (Result.MESSAGE_KEY.equals(key)) {
                continue;
            }

            // 컬렉션 처리 (dataList1과 같은 키에 저장된 컬렉션)
            if (value instanceof Collection<?>) {
                Collection<?> collection = (Collection<?>) value;
                for (Object item : collection) {
                    applyMaskingToObject(item);
                }
            }
            // 맵 처리 (중첩된 맵 구조 처리)
            else if (value instanceof Map<?, ?>) {
                Map<?, ?> map = (Map<?, ?>) value;
                for (Object mapValue : map.values()) {
                    applyMaskingToObject(mapValue);
                }
            }
            // 단일 객체 처리
            else {
                applyMaskingToObject(value);
            }
        }
    }

    private void applyMaskingToObject(Object obj) {
        if (ObjectUtils.isEmpty(obj)) {
            return;
        }

        try {
            // doMasking 메소드가 있는지 확인하고 호출
            Method maskingMethod = obj.getClass().getMethod("doMasking");
            maskingMethod.invoke(obj);
        } catch (NoSuchMethodException e) {
            // doMasking 메소드가 없는 경우 무시
            log.warn("[마스킹 처리 메소드가 정의되지 않은 DTO클래스를 호출하였습니다.] 클래스: {}, 메시지: {}",
                    obj.getClass().getName(), e.getMessage());
        } catch (Exception e) {
            // 기타 예외 처리
            log.error("[마스킹 처리 중 오류가 발생하였습니다.] 클래스: {}, 메시지: {}",
                    obj.getClass().getName(), e.getMessage());
        }
    }
}
