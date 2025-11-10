package com.kdiwin.kdpp.system.service;

import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.system.dto.PartnerAccountDto;
import com.kdiwin.kdpp.system.dto.PartnerAccountRequest;

import java.util.List;
import java.util.Map;

public interface PartnerAccountService {
    List<PartnerAccountDto> getPartnerAccountList(PartnerAccountRequest.PartnerAccountListRequestDto dmaSearch);

    Map savePartnerAccountList(List<PartnerAccountDto> dltPartnerAccountList, User user);
}
