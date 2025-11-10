package com.kdiwin.kdpp.domain.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.io.Serializable;

@JsonInclude(JsonInclude.Include.ALWAYS)
@Data
public abstract class BaseDto {
    private String rowStatus;
}
