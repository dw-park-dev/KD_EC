package com.kdiwin.kdpp.system.service;

import com.kdiwin.kdpp.system.dto.CommonSystemRequest;
import com.kdiwin.kdpp.system.dto.CommonSystemPartnerDto;

import java.util.List;

public interface CommonSystemService {
    List<CommonSystemPartnerDto> getPartnerList(CommonSystemRequest.GetPartnerListRequestDto dmaSearch);
}
