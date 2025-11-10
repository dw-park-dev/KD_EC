package com.kdiwin.kdpp.batch.common.empDept;

import com.kdiwin.kdpp.batch.common.empDept.dto.ComEmpDto;
import com.kdiwin.kdpp.batch.common.empDept.dto.UserInfoDto;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemProcessor;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

@Slf4j
@Component
public class UserInfoItemProcessor implements ItemProcessor<UserInfoDto, ComEmpDto> {

    @Override
    public ComEmpDto process(UserInfoDto item) throws Exception {
        log.debug("사원 정보 변환 처리: {}", item.getId());

        ComEmpDto comEmp = new ComEmpDto();
        comEmp.setId(item.getId());
        comEmp.setName(item.getName());
        comEmp.setEmail(item.getEmail());
        comEmp.setDeptCd(item.getDeptCd());
        comEmp.setJikGub(item.getJikGub());
        comEmp.setMobile(item.getMobile());

        // 비즈니스 로직 적용
        // PASSWD가 없으면 ID로 설정
        comEmp.setPasswd(StringUtils.hasText(item.getId()) ? item.getId() : "");

        // LOGINYN이 null이면 'Y'로 설정
        comEmp.setLoginYn("Y");

        // DELYN이 null이면 'N'으로 설정
        comEmp.setDelYn("N");

        // 기본값 설정
        comEmp.setPassYn("Y");
        comEmp.setChiefYn("N");
        comEmp.setModEmpNo("SYSTEM");

        return comEmp;
    }
}
