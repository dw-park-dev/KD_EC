package com.kdiwin.kdpp.batch.common.empDept;

import com.kdiwin.kdpp.batch.common.empDept.dto.ComDeptDto;
import com.kdiwin.kdpp.batch.common.empDept.dto.DeptInfoDto;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemProcessor;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class DeptInfoItemProcessor implements ItemProcessor<DeptInfoDto, ComDeptDto> {

    @Override
    public ComDeptDto process(DeptInfoDto item) throws Exception {
        log.debug("부서 정보 변환 처리: {}", item.getDeptCd());

        ComDeptDto comDept = new ComDeptDto();
        comDept.setDeptCd(item.getDeptCd());
        comDept.setDeptNm(item.getDeptNm());
        comDept.setCompanyCd(item.getCompanyCd());
        comDept.setCompanyNm(item.getCompanyNm());
        comDept.setUseYn("Y"); // 기본값
        comDept.setModEmpNo("SYSTEM");

        return comDept;
    }
}