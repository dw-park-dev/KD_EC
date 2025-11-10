package com.kdiwin.kdpp.system.service.impl;

import com.kdiwin.kdpp.domain.dto.CommonCodeDto;
import com.kdiwin.kdpp.domain.dto.CommonGroupDto;
import com.kdiwin.kdpp.system.dto.CommonCodeRequest.CommonCodeRequestDto;
import com.kdiwin.kdpp.system.dto.CommonCodeRequest.CommonGroupRequestDto;
import com.kdiwin.kdpp.system.mapper.CommonCodeMapper;
import com.kdiwin.kdpp.system.service.CommonCodeService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class CommonCodeServiceImpl implements CommonCodeService {

    private final CommonCodeMapper commonCodeMapper;

    @Override
    @Transactional(readOnly = true)
    public List<CommonGroupDto> getCommonSearchItemList() {
        return commonCodeMapper.selectCommonSearchItemList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<CommonGroupDto> getCommonGroupList(CommonGroupRequestDto commonGroupRequestDto) {
        return commonCodeMapper.selectCommonGroupList(commonGroupRequestDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CommonCodeDto> getCommonCodeList(CommonCodeRequestDto commonCodeRequestDto) {
        return commonCodeMapper.selectCommonCodeList(commonCodeRequestDto);
    }

    @Override
    public Map saveCodeGrpListAll(List<CommonGroupDto> commonGrpList, List<CommonCodeDto> dltCommonCodeList) {
        int iCnt_grp = 0; // 등록한 그룹코드 건수
        int iCnt_code = 0; // 등록한 세부코드 건수
        int uCnt_grp = 0; // 수정한 그룹코드 건수
        int uCnt_code = 0; // 수정한 세부코드 건수
        int dCnt_grp = 0; // 삭제한 그룹코드 건수
        int dCnt_code = 0; // 삭제한 세부코드 건수

        for (CommonGroupDto commonGroup : commonGrpList) {
            String rowStatusGrp = commonGroup.getRowStatus();
            if (rowStatusGrp.equals("C")) {
                iCnt_grp += commonCodeMapper.insertCommonGrp(commonGroup);

                for (CommonCodeDto commonCode : dltCommonCodeList) {
                    String rowStatusMenuAuth = commonCode.getRowStatus();
                    if (rowStatusMenuAuth.equals("C")) {
                        iCnt_code += commonCodeMapper.insertCommonCode(commonCode);
                    }
                }
            } else if (rowStatusGrp.equals("U")) {
                for (CommonCodeDto commonCode : dltCommonCodeList) {
                    String rowStatusComCode = commonCode.getRowStatus();
                    if (rowStatusComCode.equals("C")) {
                        iCnt_code += commonCodeMapper.insertCommonCode(commonCode);
                    } else if (rowStatusComCode.equals("U")) {
                        uCnt_code += commonCodeMapper.updateCommonCode(commonCode);
                    } else if (rowStatusComCode.equals("D")) {
                        dCnt_code += commonCodeMapper.deleteCommonCode(commonCode);
                    }
                }
                uCnt_grp += commonCodeMapper.saveCommonGroup(commonGroup);
            } else if (rowStatusGrp.equals("D")) {
                commonCodeMapper.deleteCommonCodeAll(commonGroup); // 하위 코드 정보는 전체 삭제
                dCnt_grp += commonCodeMapper.deleteCommonGrp(commonGroup);
            }

        }

        Map result = new HashMap();
        result.put("STATUS", "S");
        result.put("ICNT_GRP", String.valueOf(iCnt_grp));
        result.put("ICNT_CODE", String.valueOf(iCnt_code));
        result.put("UCNT_GRP", String.valueOf(uCnt_grp));
        result.put("UCNT_CODE", String.valueOf(uCnt_code));
        result.put("DCNT_GRP", String.valueOf(dCnt_grp));
        result.put("DCNT_CODE", String.valueOf(dCnt_code));
        return result;
    }

    @Override
    public Map saveCommonGrpList(List<CommonGroupDto> commonGrpList) {
        int iCnt = 0;
        int uCnt = 0;
        int dCnt = 0;

        for (CommonGroupDto commonGroup : commonGrpList) {
            String rowStatus = commonGroup.getRowStatus();
            if (rowStatus.equals("C")) {
                iCnt += commonCodeMapper.insertCommonGroup(commonGroup);
            } else if (rowStatus.equals("U")) {
                uCnt += commonCodeMapper.saveCommonGroup(commonGroup);
            } else if (rowStatus.equals("D")) {
                commonCodeMapper.deleteCommonCodeAll(commonGroup); // 하위 코드 정보는 전체 삭제
                dCnt += commonCodeMapper.deleteCommonGroup(commonGroup);
            }
        }

        Map result = new HashMap();
        result.put("STATUS", "S");
        result.put("ICNT", String.valueOf(iCnt));
        result.put("UCNT", String.valueOf(uCnt));
        result.put("DCNT", String.valueOf(dCnt));
        return result;
    }

    @Override
    public Map saveCommonCodeList(List<CommonCodeDto> commonCodeList) {
        int iCnt = 0;
        int uCnt = 0;
        int dCnt = 0;

        for (CommonCodeDto commonCode : commonCodeList) {
            String rowStatus = commonCode.getRowStatus();
            if (rowStatus.equals("C")) {
                iCnt += commonCodeMapper.insertCommonCode(commonCode);
            } else if (rowStatus.equals("U")) {
                uCnt += commonCodeMapper.updateCommonCode(commonCode);
            } else if (rowStatus.equals("D")) {
                dCnt += commonCodeMapper.deleteCommonCode(commonCode);
            }
        }

        Map result = new HashMap();
        result.put("STATUS", "S");
        result.put("ICNT", String.valueOf(iCnt));
        result.put("UCNT", String.valueOf(uCnt));
        result.put("DCNT", String.valueOf(dCnt));
        return result;
    }



}
