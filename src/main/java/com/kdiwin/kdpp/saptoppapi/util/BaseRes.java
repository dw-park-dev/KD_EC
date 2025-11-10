package com.kdiwin.kdpp.saptoppapi.util;


import lombok.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BaseRes {

    private String targetCode;
    private String targetCodeDetail;
    private String code;
    private String message;
    private BaseData data;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class BaseData {
        private Integer count;
        private Object records;
    }

    public static <T> ResponseEntity<?> success(T t) {

        int count = 1;

        if (t instanceof List<?> tList) {
            count = tList.size();
        }

        return ResponseEntity.ok(BaseRes.builder()
                .targetCode("ECS")
                .targetCodeDetail("ECS")
                .code("200")
                .message("Success")
                .data(BaseData.builder()
                        .count(count)
                        .records(t)
                        .build())
                .build());
    }

    public static ResponseEntity<?> fail(String code, String message) {
        return ResponseEntity.ok(BaseRes.builder()
                .targetCode("ECS")
                .targetCodeDetail("ECS")
                .code(code)
                .message(message)
                .data(null)
                .build());
    }

    public static <T> ResponseEntity<?> fail(String code, String message, T t) {
        return ResponseEntity.ok(BaseRes.builder()
                .targetCode("ECS")
                .targetCodeDetail("ECS")
                .code(code)
                .message(message)
                .data(BaseData.builder()
                        .count(0)
                        .records(t)
                        .build())
                .build());
    }
}
