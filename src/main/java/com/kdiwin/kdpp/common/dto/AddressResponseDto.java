package com.kdiwin.kdpp.common.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AddressResponseDto {

    @JsonProperty("documents")
    private List<DocumentAddressDto> documents;

    @JsonProperty("meta")
    private MetaDto meta;
}