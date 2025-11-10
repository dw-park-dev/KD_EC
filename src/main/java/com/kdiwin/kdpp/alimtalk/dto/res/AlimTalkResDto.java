package com.kdiwin.kdpp.alimtalk.dto.res;


import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
public class AlimTalkResDto {
    private String code;
    private String message;
    private List<Data> data;


    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Data {
        private String cliKey;
        private String msgKey;
        private String phone;
        private String code;
        private String message;
    }
}
