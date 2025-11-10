package com.kdiwin.kdpp.batch.common.empDept;

import com.kdiwin.kdpp.batch.common.empDept.dto.DeptInfoDto;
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
public class DeptInfoItemReader implements ItemReader<DeptInfoDto> {

    private final DeptEmpIftMapper deptEmpIftMapper;
    private Iterator<DeptInfoDto> deptInfoIterator;

    @PostConstruct
    public void init() {
        List<DeptInfoDto> deptInfoList = deptEmpIftMapper.selectAllDeptInfo();
        log.info("부서 정보 조회 완료. 총 {}건", deptInfoList.size());
        this.deptInfoIterator = deptInfoList.iterator();
    }

    @Override
    public DeptInfoDto read() throws Exception, UnexpectedInputException, ParseException, NonTransientResourceException {
        if (deptInfoIterator != null && deptInfoIterator.hasNext()) {
            return deptInfoIterator.next();
        }
        return null;
    }
}
