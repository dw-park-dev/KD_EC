package com.kdiwin.kdpp.system.service;

public interface AuthChangeLogService {
    void saveAuthChangeLog(String memberId, String changerId, String oldAuths, String newAuths);
}
