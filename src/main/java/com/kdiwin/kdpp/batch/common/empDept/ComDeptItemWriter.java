package com.kdiwin.kdpp.batch.common.empDept;

import com.kdiwin.kdpp.batch.common.empDept.dto.ComDeptDto;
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
public class ComDeptItemWriter implements ItemWriter<ComDeptDto> {

    private final DeptEmpIftMapper deptEmpIftMapper;

    @Override
    public void write(List<? extends ComDeptDto> items) throws Exception {
        int insertCount = 0;
        int updateCount = 0;
        int skipCount = 0;

        for (ComDeptDto item : items) {
            ComDeptDto existingDept = deptEmpIftMapper.selectComDeptByDeptCd(item.getDeptCd());

            if (existingDept == null) {
                // 새로운 데이터 삽입
                deptEmpIftMapper.insertComDept(item);
                insertCount++;
                log.debug("부서 정보 신규 등록: {}", item.getDeptCd());
            } else {
                // 기존 데이터와 비교하여 다르면 업데이트
                if (!isDeptDataEqual(existingDept, item)) {
                    deptEmpIftMapper.updateComDept(item);
                    updateCount++;
                    log.debug("부서 정보 업데이트: {}", item.getDeptCd());
                } else {
                    skipCount++;
                    log.debug("부서 정보 변경 없음: {}", item.getDeptCd());
                }
            }
        }

        log.info("부서 정보 Writer 처리 완료. 신규: {}, 업데이트: {}, 스킵: {}", insertCount, updateCount, skipCount);
    }

    private boolean isDeptDataEqual(ComDeptDto existing, ComDeptDto newData) {
        return Objects.equals(existing.getDeptNm(), newData.getDeptNm()) &&
                Objects.equals(existing.getCompanyCd(), newData.getCompanyCd()) &&
                Objects.equals(existing.getCompanyNm(), newData.getCompanyNm()) &&
                Objects.equals(existing.getUseYn(), newData.getUseYn());
    }
}
