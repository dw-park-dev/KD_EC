package com.kdiwin.kdpp.domain.dto;

import java.time.LocalDateTime;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class FileDto extends BaseDto{
	private String clsfct1;
    private String clsfct2;
    private String clsfct3;
    private String classType;
    private String psnr;
    private String floc;
    private String fname;
    private String deleteYn;
    private LocalDateTime createDate;
    private String checkYn;

    private String partnerNm;
}
