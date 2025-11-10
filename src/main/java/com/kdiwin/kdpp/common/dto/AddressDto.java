package com.kdiwin.kdpp.common.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data

@AllArgsConstructor
@NoArgsConstructor
public class AddressDto {
    @JsonProperty("address_name")
    private String addressName;

    @JsonProperty("b_code")
    private String bCode;

    @JsonProperty("h_code")
    private String hCode;

    @JsonProperty("main_address_no")
    private String mainAddressNo;

    @JsonProperty("mountain_yn")
    private String mountainYn;

    @JsonProperty("region_1depth_name")
    private String region1DepthName;

    @JsonProperty("region_2depth_name")
    private String region2DepthName;

    @JsonProperty("region_3depth_h_name")
    private String region3DepthHName;

    @JsonProperty("region_3depth_name")
    private String region3DepthName;

    @JsonProperty("sub_address_no")
    private String subAddressNo;

    @JsonProperty("x")
    private String x;

    @JsonProperty("y")
    private String y;
}
