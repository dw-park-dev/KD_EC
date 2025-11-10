package com.kdiwin.kdpp.common.mapper;

import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.NextSnRequestDTO;
import com.kdiwin.kdpp.domain.dto.*;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SequenceMapper {

    ContCommonCodeDto getComCode(NextSnRequestDTO requestDTO);

    SnSeqDTO getSnSeq(@Param("bspCd") String bspCd, @Param("snInd") String snInd, @Param("snKey") String snKey);

    void updateSnSeq(SnSeqDTO snSeqDTO);

    void insertSnSeq(SnSeqDTO snSeqDTO);

    void deleteContFileChk(@Param("outNextSn") String outNextSn);
}
