package com.kdiwin.kdpp.domain.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class ContGwWrapper<T> {
    @JsonProperty(value = "body")
    private T body;
}