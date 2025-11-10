package com.kdiwin.kdpp.config.security.authentication;

import org.springframework.security.authentication.AbstractAuthenticationToken;

public class RestoreAuthenticationToken extends AbstractAuthenticationToken {
    private final String originalUserId;

    public RestoreAuthenticationToken(String originalUserId) {
        super(null);
        this.originalUserId = originalUserId;
        setAuthenticated(false);
    }

    @Override
    public Object getCredentials() {
        return null;
    }

    @Override
    public Object getPrincipal() {
        return originalUserId;
    }
}
