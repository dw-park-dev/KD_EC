package com.kdiwin.kdpp.batch.common.empDept.mapper;

import com.kdiwin.kdpp.batch.common.empDept.dto.ComDeptDto;
import com.kdiwin.kdpp.batch.common.empDept.dto.ComEmpDto;
import com.kdiwin.kdpp.batch.common.empDept.dto.DeptInfoDto;
import com.kdiwin.kdpp.batch.common.empDept.dto.UserInfoDto;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface DeptEmpIftMapper {
    List<DeptInfoDto> selectAllDeptInfo();
    List<UserInfoDto> selectAllUserInfo();

    void insertComDept(ComDeptDto comDeptDto);
    void updateComDept(ComDeptDto comDeptDto);
    ComDeptDto selectComDeptByDeptCd(String deptCd);
    void deleteAllComDept();

    void insertComEmp(ComEmpDto comEmpDto);
    void updateComEmp(ComEmpDto comEmpDto);
    ComEmpDto selectComEmpById(String id);
    void deleteAllComEmp();
}
