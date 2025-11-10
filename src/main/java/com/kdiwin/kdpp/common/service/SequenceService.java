package com.kdiwin.kdpp.common.service;

import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.NextSnRequestDTO;
import com.kdiwin.kdpp.domain.dto.NextSnResponseDto;

public interface SequenceService {
    public NextSnResponseDto getNextSn(NextSnRequestDTO requestDTO);
}
