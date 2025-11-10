package com.kdiwin.kdpp.common.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DocumentAddressDto {
    @JsonProperty("address")
    private AddressDto address;

    @JsonProperty("address_name")
    private String addressName;

    @JsonProperty("address_type")
    private String addressType;

    @JsonProperty("road_address")
    private RoadAddressDto roadAddress;

    @JsonProperty("x")
    private String x;

    @JsonProperty("y")
    private String y;
}
