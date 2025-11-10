package com.kdiwin.kdpp.alimtalk.dto.req;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AlimTalkReqDto {

    private String clickUrlYn;
    private String filterYn;
    private List<String> filterGrpLst;
    private String callback;
    private String campaignId;
    private Agency agency;
    private String resvYn;
    private String resvReqDt;
    private String deptCode;
    private String title;
    private String msg;
    private String kkoChId;
    private String tmpltCode;
    private String service;
    private List<Buttons> buttons;
    private List<RecvInfoLst> recvInfoLst;
    private List<FbInfoLst> fbInfoLst;
    private String groupKey;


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
    public static class Buttons {
        private String name;
        private String linkType;
        private String linkMo;
        private String linkPc;
        private String linkAnd;
        private String linkIos;
    }


    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class RecvInfoLst {
        private String cliKey;
        private String phone;
        private List<MergeData> mergeData;
    }


    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class MergeData {
        private String name;
        private String time;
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
