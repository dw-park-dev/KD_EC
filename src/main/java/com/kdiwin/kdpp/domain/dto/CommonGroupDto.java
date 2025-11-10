package com.kdiwin.kdpp.domain.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;


@Data
@ToString(callSuper=true)
@EqualsAndHashCode(callSuper = true)
public class CommonGroupDto extends BaseDto {
	private String grpCd;
	private String grpNm;
	private Integer sortOrder;
	private String useYn;
	private String note;
}
