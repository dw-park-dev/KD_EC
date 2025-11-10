package com.kdiwin.kdpp.config.security;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.kdiwin.kdpp.common.service.MainService;
import com.kdiwin.kdpp.login.dto.User;
import io.jsonwebtoken.*;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.util.Pair;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Component
public class TokenProvider {

    private final ObjectMapper objectMapper;


    protected static final String AUTHORITIES_KEY = "auth";
    protected static final String USERNAME_KEY = "username";
    protected static final String PARTNER_CD_KEY = "partnerCd";
    protected static final String PARTNER_NM_KEY = "partnerNm";
    protected static final String MEMBER_NM_KEY = "memberNm";
    protected static final String DEPT_CD_KEY = "deptCd";
    protected static final String DEPT_NM_KEY = "deptNm";
    protected static final String COMPANY_ID_KEY = "companyId";
    protected static final String COMPANY_NM_KEY = "companyNm";
    protected static final String KDEMPYN_KEY = "kdEmpYn";
    protected static final String LOGINTYPE_KEY = "loginType";
    public static final String IMPERSONATED_BY = "impersonatedBy";

    protected final String secret;
    protected final long tokenValidityInMilliseconds;
    protected final long refreshTokenValidityInMilliseconds;

    protected Key key;

    @Getter
    @RequiredArgsConstructor
    public enum TokenStatus {
        OK("OK"),
        INVALID_SIGNATURE("잘못된 JWT 서명입니다."),
        EXPIRED("만료된 JWT 토큰입니다."),
        UNSUPPORTED("지원되지 않는 JWT 토큰입니다."),
        ILLEGAL("JWT 토큰이 잘못되었습니다."),
        ERROR("JWT 토큰 오류");

        private final String message;
    }

    public TokenProvider(@Value("${jwt.secret.key}") String secret, @Value("${jwt.tokenValidityInSeconds}") long tokenValidityInSeconds, ObjectMapper objectMapper
    ) {
        this.objectMapper = objectMapper;

        this.secret = secret;
        this.tokenValidityInMilliseconds = tokenValidityInSeconds * 1000;
        this.refreshTokenValidityInMilliseconds = 12 * 3600 * 1000;

        byte[] keyBytes = Decoders.BASE64.decode(secret);
        this.key = Keys.hmacShaKeyFor(keyBytes);
    }

    public Pair<String, Date> createTokenAndValidity(Authentication authentication, String impersonatedBy) {
        String authorities =
                authentication.getAuthorities().stream()
                        .map(GrantedAuthority::getAuthority)
                        .collect(Collectors.joining(","));

        System.out.println("authorities = " + authorities );

        long now = (new Date()).getTime();
        Date validity = new Date(now + this.tokenValidityInMilliseconds);

        User user = (User) authentication.getPrincipal();

//        System.out.println("user !!! = " + user.toString() );

        return Pair.of(
                Jwts.builder()
                        .setSubject(authentication.getName())
                        .claim(AUTHORITIES_KEY, authorities)
                        .claim(USERNAME_KEY, user.getUsername())
                        .claim(PARTNER_CD_KEY, user.getPartnerCd())
                        .claim(PARTNER_NM_KEY, user.getPartnerNm())
                        .claim(MEMBER_NM_KEY, user.getMemberNm())
                        .claim(DEPT_CD_KEY, user.getDeptCd())
                        .claim(DEPT_NM_KEY, user.getDeptNm())
                        .claim(COMPANY_ID_KEY, user.getCompanyId())
                        .claim(COMPANY_NM_KEY, user.getCompanyNm())
                        .claim(KDEMPYN_KEY, user.getKdEmpYn())
                        .claim(LOGINTYPE_KEY, user.getLoginType())
                        .claim(IMPERSONATED_BY, impersonatedBy)
                        .signWith(key, SignatureAlgorithm.HS256)
                        .setExpiration(validity)
                        .compact(),
                validity);
    }

    public String createRefreshToken(Authentication authentication) {
        Claims claims = Jwts.claims().setSubject(authentication.getName());
        Date now = new Date();
        Date expireDate = new Date(now.getTime() + refreshTokenValidityInMilliseconds);

        return Jwts.builder()
                .setClaims(claims)
                .setIssuedAt(now)
                .setExpiration(expireDate)
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }


    public Authentication getAuthentication(String token) {
        Claims claims = Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token).getBody();


        String username = getStringValue(claims.get(USERNAME_KEY));
        String partnerCd = getStringValue(claims.get(PARTNER_CD_KEY));
        String partnerNm = getStringValue(claims.get(PARTNER_NM_KEY));
        String memberNm = getStringValue(claims.get(MEMBER_NM_KEY));
        String deptCd = getStringValue(claims.get(DEPT_CD_KEY));
        String deptNm = getStringValue(claims.get(DEPT_NM_KEY));
        String companyId = getStringValue(claims.get(COMPANY_ID_KEY));
        String companyNm = getStringValue(claims.get(COMPANY_NM_KEY));

        String kdEmpYn = getStringValue(claims.get(KDEMPYN_KEY));
        String loginType = getStringValue(claims.get(LOGINTYPE_KEY));

        // 대행처리
        String impersonatedBy = getStringValue(claims.get(IMPERSONATED_BY));


        Set<? extends GrantedAuthority> authorities =
                Arrays.stream(claims.get(AUTHORITIES_KEY).toString().split(","))
                        .map(SimpleGrantedAuthority::new)
                        .collect(Collectors.toSet());

        return new UsernamePasswordAuthenticationToken( new User(username, partnerCd, partnerNm, memberNm, deptCd, deptNm, companyId, companyNm, kdEmpYn, loginType, impersonatedBy),
                 "", authorities);
    }

    private String getStringValue(Object value) {
        return value == null ? "" : value.toString();
    }

    public TokenStatus validateToken(String token) {
        try {
            Claims claims =
                    Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token).getBody();
            log.debug("claims ="+ claims);
            return TokenStatus.OK;
        } catch (SecurityException | MalformedJwtException e) {
            return TokenStatus.INVALID_SIGNATURE;
        } catch (ExpiredJwtException e) {
            return TokenStatus.EXPIRED;
        } catch (UnsupportedJwtException e) {
            return TokenStatus.UNSUPPORTED;
        } catch (IllegalArgumentException e) {
            return TokenStatus.ILLEGAL;
        } catch (Exception e) {
            return TokenStatus.ERROR;
        }
    }

    /**
     * JWT 토큰의 남은 유효 시간을 밀리초 단위로 반환
     * @param token JWT 토큰 문자열
     * @return 남은 시간(밀리초)
     */
    public long getRemainingTime(String token) {
        try {
            // 토큰에서 만료 시간(exp) 클레임을 직접 추출
            Base64.Decoder decoder = Base64.getUrlDecoder();

            // 토큰을 . 기준으로 분리하여 payload 부분만 가져옴
            String[] parts = token.split("\\.");
            String payload = new String(decoder.decode(parts[1]));

            // JSON 파싱
            JsonNode node = objectMapper.readTree(payload);

            // exp 클레임 값 추출 (초 단위)
            long expTime = node.get("exp").asLong() * 1000; // 밀리초로 변환
            long currentTime = System.currentTimeMillis();

            return Math.max(0, expTime - currentTime);
        } catch (Exception e) {
            log.error("토큰 만료시간 파싱 실패", e);
            return 0;
        }
    }

    /**
     * 설정된 토큰의 전체 유효 시간을 밀리초 단위로 반환
     * @return 토큰 유효 시간 (밀리초)
     */
    public long getValidTime() {
        return this.tokenValidityInMilliseconds;
    }



}
