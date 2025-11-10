package com.kdiwin.kdpp.batch.common.empDept;

import com.kdiwin.kdpp.batch.common.empDept.dto.UserInfoDto;
import com.kdiwin.kdpp.batch.common.empDept.mapper.DeptEmpIftMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemReader;
import org.springframework.batch.item.NonTransientResourceException;
import org.springframework.batch.item.ParseException;
import org.springframework.batch.item.UnexpectedInputException;
import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;
import java.util.Iterator;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class UserInfoItemReader implements ItemReader<UserInfoDto> {

    private final DeptEmpIftMapper deptEmpIftMapper;
    private Iterator<UserInfoDto> userInfoIterator;

    @PostConstruct
    public void init() {
        List<UserInfoDto> userInfoList = deptEmpIftMapper.selectAllUserInfo();
        log.info("사원 정보 조회 완료. 총 {}건", userInfoList.size());
        this.userInfoIterator = userInfoList.iterator();
    }

    @Override
    public UserInfoDto read() throws Exception, UnexpectedInputException, ParseException, NonTransientResourceException {
        if (userInfoIterator != null && userInfoIterator.hasNext()) {
            return userInfoIterator.next();
        }
        return null;
    }
}
