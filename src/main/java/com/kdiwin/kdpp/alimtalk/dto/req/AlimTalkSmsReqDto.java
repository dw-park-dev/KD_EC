package com.kdiwin.kdpp.alimtalk.dto.req;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AlimTalkSmsReqDto {


    private String callback;
    private String campaignId;
    private Agency agency;
    private String resvYn;
    private String resvReqDt;
    private String deptCode;
    private String msg;

    private List<RecvInfoLst> recvInfoLst;
    private List<String> fbInfoLst;



    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Agency {
        private String kisaOrigCode;
        private String rcsAgencyId;
        private String rcsAgencyKey;
    }


    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class RecvInfoLst {
        private String cliKey;
        private String phone;
        private MergeData mergeData;
    }


    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class MergeData {
        private String maktx;
    }


    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class FbInfoLst {
        private String ch;
        private String title;
        private String msg;
        private String fileId;
    }
}
