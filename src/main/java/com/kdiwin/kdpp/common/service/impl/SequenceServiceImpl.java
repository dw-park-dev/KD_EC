package com.kdiwin.kdpp.common.service.impl;

import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.NextSnRequestDTO;
import com.kdiwin.kdpp.common.mapper.SequenceMapper;
import com.kdiwin.kdpp.common.service.SequenceService;
import com.kdiwin.kdpp.domain.dto.ContCommonCodeDto;
import com.kdiwin.kdpp.domain.dto.NextSnResponseDto;
import com.kdiwin.kdpp.domain.dto.SnSeqDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
public class SequenceServiceImpl implements SequenceService {

    @Autowired
    private final SequenceMapper sequenceMapper;

    @Transactional
    public NextSnResponseDto getNextSn(NextSnRequestDTO requestDTO) {
        String outNextSn = "";

        // 1. T_COM_COMCODE 조회
        ContCommonCodeDto codeInfo = sequenceMapper.getComCode(requestDTO);
        if (codeInfo == null) {
            return null;
        }

        String prefix1 = codeInfo.getCd2();
        String prefix2 = codeInfo.getCd3();
        String prefix3 = codeInfo.getCd4();
        int seqLen = Integer.parseInt(codeInfo.getCd5());
        int seqAddValue = Integer.parseInt(codeInfo.getCd6());

        // 2. Prefix 설정
        String snKey = formatPrefix(prefix1) + formatPrefix(prefix2) + formatPrefix(prefix3);

        // 3. 시퀀스 조회
        SnSeqDTO existingSeqDTO = sequenceMapper.getSnSeq(requestDTO.getBspCd(), requestDTO.getSnInd(), snKey);
        String newSeq = (existingSeqDTO != null)
                ? String.format("%0" + seqLen + "d", Integer.parseInt(existingSeqDTO.getSnSeq()) + seqAddValue)
                : String.format("%0" + seqLen + "d", seqAddValue);

        SnSeqDTO snSeqDTO = new SnSeqDTO();
        snSeqDTO.setBspCd(requestDTO.getBspCd());
        snSeqDTO.setSnInd(requestDTO.getSnInd());
        snSeqDTO.setSnKey(snKey);
        snSeqDTO.setSnSeq(newSeq);

        if (existingSeqDTO != null) {
            sequenceMapper.updateSnSeq(snSeqDTO);
        } else {
            sequenceMapper.insertSnSeq(snSeqDTO);
        }

        // 4. 최종 결과 조합
        outNextSn = snKey + newSeq;

        // 5. 삭제 로직 수행
//        sequenceMapper.deleteContFileChk(outNextSn);

        NextSnResponseDto responseDto = new NextSnResponseDto();
        responseDto.setNextSn(outNextSn);
        return responseDto;
    }

    private String formatPrefix(String prefix) {
        if (prefix == null || prefix.trim().isEmpty()) {
            return "";
        }
        LocalDate now = LocalDate.now();
        switch (prefix) {
            case "YYYY": return String.valueOf(now.getYear());
            case "YY": return String.format("%02d", now.getYear() % 100);
            case "YYMM": return now.format(DateTimeFormatter.ofPattern("yyMM"));
            case "YYYYMM": return now.format(DateTimeFormatter.ofPattern("yyyyMM"));
            case "YYMMDD": return now.format(DateTimeFormatter.ofPattern("yyMMdd"));
            case "YYYYMMDD": return now.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
            case "MM": return String.format("%02d", now.getMonthValue());
            default: return prefix;
        }
    }
}
