package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class MenuDto extends BaseDto {
    private String menuCd;
    private String menuNm;
    private String parentMenuCd;
    private Integer menuLevel;
    private Integer sortOrder;
    private String programCd;
    private String useYn;
    private String note;            // 비고

    // --------
    private String programNm;
    private String parentMenuNm;
    private String programGroupCd;
    private String programGroupNm;
}
