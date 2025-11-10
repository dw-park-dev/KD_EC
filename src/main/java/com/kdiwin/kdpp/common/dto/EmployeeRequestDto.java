package com.kdiwin.kdpp.common.dto;

import com.kdiwin.kdpp.domain.dto.EmployeeDto;

import lombok.Data;

import java.util.List;

public class EmployeeRequestDto {

    @Data
    public static class DeleteUserListRequest {
        private List<DeleteUserListRequestsDto> dlt_delete;
    }

    @Data
    public static class DeleteUserListRequestsDto {
        private String id;
    }

    @Data
    public static class SaveUserListRequest {
        private List<EmployeeDto> dlt_userList;
    }
}
