package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class NoticeDto extends BaseDto {
    private String boardIdx;
    private String boardType;
    private String boardTypeNm;
    private String boardTitle;
    private String boardContent;
    private String boardWriter;
    private String boardRegDate;
    private String boardModDate;
    private String fileCnt;
    private String fileYn;

    private String prevIdx;
    private String prevTitle;
    private String prevCreateDate;
    private String prevSeq;

    private String nextIdx;
    private String nextTitle;
    private String nextCreateDate;
    private String nextSeq;
}
