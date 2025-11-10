package com.kdiwin.kdpp.common.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RoadAddressDto {
    @JsonProperty("address_name")
    private String addressName;

    @JsonProperty("building_name")
    private String buildingName;

    @JsonProperty("main_building_no")
    private String mainBuildingNo;

    @JsonProperty("region_1depth_name")
    private String region1DepthName;

    @JsonProperty("region_2depth_name")
    private String region2DepthName;

    @JsonProperty("region_3depth_name")
    private String region3DepthName;

    @JsonProperty("road_name")
    private String roadName;

    @JsonProperty("sub_building_no")
    private String subBuildingNo;

    @JsonProperty("underground_yn")
    private String undergroundYn;

    @JsonProperty("x")
    private String x;

    @JsonProperty("y")
    private String y;

    @JsonProperty("zone_no")
    private String zoneNo;
}
