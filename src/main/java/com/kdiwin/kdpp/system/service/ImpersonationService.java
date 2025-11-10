package com.kdiwin.kdpp.system.service;

import com.kdiwin.kdpp.login.dto.User;

public interface ImpersonationService {
    String impersonate(User user, String targetUserId);

    String restore(User user, String originalUser);
}
