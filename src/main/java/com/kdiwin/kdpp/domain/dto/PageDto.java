package com.kdiwin.kdpp.domain.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

@JsonInclude(JsonInclude.Include.ALWAYS)
@Data
public abstract class PageDto {
    private int currentPage;
    private int pageSize;
    public int getOffset() { return (currentPage - 1) * pageSize;}
}
