package com.kdiwin.kdpp.common.service;

import java.util.List;
import java.util.Map;

public interface MainService {
    Map selectReleasetTotalCnt();

    List selectRelease(Map dbParam);
}
