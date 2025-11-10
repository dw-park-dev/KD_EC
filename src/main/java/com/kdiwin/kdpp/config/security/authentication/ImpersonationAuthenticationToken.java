package com.kdiwin.kdpp.config.security.authentication;

import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;

import java.util.Collection;

public class ImpersonationAuthenticationToken extends AbstractAuthenticationToken {
    private final String targetUserId;
    private final String actingUserId;

    public ImpersonationAuthenticationToken(String targetUserId, String actingUserId) {
        super(null);
        this.targetUserId = targetUserId;
        this.actingUserId = actingUserId;
        setAuthenticated(false);
    }

    public ImpersonationAuthenticationToken(String targetUserId, String actingUserId,
                                            Collection<? extends GrantedAuthority> authorities) {
        super(authorities);
        this.targetUserId = targetUserId;
        this.actingUserId = actingUserId;
        setAuthenticated(true);
    }



    @Override
    public Object getCredentials() {
        return null;
    }

    @Override
    public Object getPrincipal() {
        return targetUserId;
    }

    public String getActingUserId() {
        return actingUserId;
    }

}
