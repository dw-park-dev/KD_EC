package com.kdiwin.kdpp.batch.common.empDept;

import com.kdiwin.kdpp.batch.common.empDept.dto.ComEmpDto;
import com.kdiwin.kdpp.batch.common.empDept.mapper.DeptEmpIftMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemWriter;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Objects;

@Slf4j
@Component
@RequiredArgsConstructor
public class ComEmpItemWriter implements ItemWriter<ComEmpDto> {

    private final DeptEmpIftMapper deptEmpIftMapper;

    @Override
    public void write(List<? extends ComEmpDto> items) throws Exception {
        int insertCount = 0;
        int updateCount = 0;
        int skipCount = 0;

        for (ComEmpDto item : items) {
            ComEmpDto existingEmp = deptEmpIftMapper.selectComEmpById(item.getId());

            if (existingEmp == null) {
                // 새로운 데이터 삽입
                deptEmpIftMapper.insertComEmp(item);
                insertCount++;
                log.debug("사원 정보 신규 등록: {}", item.getId());
            } else {
                // 기존 데이터와 비교하여 다르면 업데이트
                if (!isEmpDataEqual(existingEmp, item)) {
                    deptEmpIftMapper.updateComEmp(item);
                    updateCount++;
                    log.debug("사원 정보 업데이트: {}", item.getId());
                } else {
                    skipCount++;
                    log.debug("사원 정보 변경 없음: {}", item.getId());
                }
            }
        }

        log.info("사원 정보 Writer 처리 완료. 신규: {}, 업데이트: {}, 스킵: {}", insertCount, updateCount, skipCount);
    }

    private boolean isEmpDataEqual(ComEmpDto existing, ComEmpDto newData) {
        return Objects.equals(existing.getName(), newData.getName()) &&
                Objects.equals(existing.getEmail(), newData.getEmail()) &&
                Objects.equals(existing.getDeptCd(), newData.getDeptCd()) &&
                Objects.equals(existing.getJikGub(), newData.getJikGub()) &&
                Objects.equals(existing.getMobile(), newData.getMobile()) &&
                Objects.equals(existing.getLoginYn(), newData.getLoginYn()) &&
                Objects.equals(existing.getDelYn(), newData.getDelYn()) &&
                Objects.equals(existing.getPassYn(), newData.getPassYn()) &&
                Objects.equals(existing.getChiefYn(), newData.getChiefYn());
    }
}
