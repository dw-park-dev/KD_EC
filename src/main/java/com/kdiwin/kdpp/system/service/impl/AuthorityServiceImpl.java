package com.kdiwin.kdpp.system.service.impl;

import com.kdiwin.kdpp.domain.dto.AuthorityDto;
import com.kdiwin.kdpp.domain.dto.MemberDto;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.login.mapper.UserMapper;
import com.kdiwin.kdpp.system.dto.AuthChangeLogDto;
import com.kdiwin.kdpp.system.dto.AuthorityMemberDto;
import com.kdiwin.kdpp.system.dto.AuthorityRequest;
import com.kdiwin.kdpp.system.dto.AuthorityRequest.AuthorityMemberRequestDto;
import com.kdiwin.kdpp.system.dto.AuthorityRequest.AuthorityRequestDto;
import com.kdiwin.kdpp.system.mapper.AuthChangeLogMapper;
import com.kdiwin.kdpp.system.mapper.AuthorityMapper;
import com.kdiwin.kdpp.system.service.AuthorityService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthorityServiceImpl implements AuthorityService {

    private final AuthorityMapper authorityMapper;
    private final UserMapper userMapper;
    private final AuthChangeLogMapper authChangeLogMapper;

    @Override
    public List<AuthorityDto> getAuthorityList(AuthorityRequestDto authorityRequestDto) {
        return authorityMapper.selectAuthorityList(authorityRequestDto);
    }

    @Override
    public List<AuthorityDto> getAuthoritySearchItem() {
        return authorityMapper.selectAuthoritySearchItem();
    }

    @Override
    public List<AuthorityMemberDto> getAuthorityMemberList(AuthorityMemberRequestDto authorityMemberRequestDto) {
        return authorityMapper.selectAuthorityMemberList(authorityMemberRequestDto);
    }

    @Override
    public List<MemberDto> getExcludeAuthorityMemberList(AuthorityRequest.ExcludeAuthorityMemberRequesDto excludeAuthorityMemberRequesDto) {
        return authorityMapper.selectExcludeAuthorityMemberList(excludeAuthorityMemberRequesDto);
    }

    @Override
    public Map saveAuthority(List<AuthorityDto> authorityDtoList) {
        int iCnt = 0;
        int uCnt = 0;
        int dCnt = 0;

        for (AuthorityDto authorityDto : authorityDtoList) {
            String rowStatus = authorityDto.getRowStatus();
            if (rowStatus.equals("C")) {
                iCnt += authorityMapper.insertAuthority(authorityDto);
            } else if (rowStatus.equals("U")) {
                uCnt += authorityMapper.updateAuthority(authorityDto);
            } else if (rowStatus.equals("D")) {
                // 하위코드 모두 삭제
                AuthorityMemberDto authorityMemberDto = new AuthorityMemberDto();
                authorityMemberDto.setAuthorityCd(authorityDto.getAuthorityCd());
                authorityMapper.deleteAuthorityMember(authorityMemberDto);

                dCnt += authorityMapper.deleteAuthority(authorityDto);
            }
        }

        Map result = new HashMap();
        result.put("STATUS", "S");
        result.put("ICNT", String.valueOf(iCnt));
        result.put("UCNT", String.valueOf(uCnt));
        result.put("DCNT", String.valueOf(dCnt));
        return result;
    }

    @Override
    public Map saveAuthorityMember(List<AuthorityMemberDto> authorityMemberDtoList, User user) {
        int iCnt = 0;
        int uCnt = 0;
        int dCnt = 0;

        for (AuthorityMemberDto authorityMemberDto : authorityMemberDtoList) {
            String rowStatus = authorityMemberDto.getRowStatus();
            if (rowStatus.equals("C")) {
                iCnt += authorityMapper.insertAuthorityMember(authorityMemberDto);
            } else if (rowStatus.equals("D")) {
                dCnt += authorityMapper.deleteAuthorityMember(authorityMemberDto);
            }
        }

        Map result = new HashMap();
        result.put("STATUS", "S");
        result.put("ICNT", String.valueOf(iCnt));
        result.put("UCNT", String.valueOf(uCnt));
        result.put("DCNT", String.valueOf(dCnt));
        return result;
    }


    @Override
    public Map saveAuthorityAll(List<AuthorityDto> authorityDtoList, List<AuthorityMemberDto> authorityMemberDtoList, User user) {
        int iCnt_auth = 0; // 등록한 권한 건수
        int iCnt_authMem = 0; // 등록한 권한별 사용자 건수
        int uCnt_auth = 0; // 수정한 권한 건수
        int dCnt_grp = 0; // 삭제한 그룹코드 건수
        int dCnt_authMem = 0; // 삭제한 세부코드 건수

        for (AuthorityDto authorityDto : authorityDtoList) {
            String rowStatusAuth = authorityDto.getRowStatus();
            if (rowStatusAuth.equals("C")) {
                iCnt_auth += authorityMapper.insertAuthority(authorityDto);

                for (AuthorityMemberDto authorityMemberDto : authorityMemberDtoList) {
                    String rowStatusAuthMember = authorityMemberDto.getRowStatus();
                    if (rowStatusAuthMember.equals("C")) {
                        iCnt_authMem += authorityMapper.insertAuthorityMember(authorityMemberDto);
                    }
                }
            } else if (rowStatusAuth.equals("U")) {
                for (AuthorityMemberDto authorityMemberDto : authorityMemberDtoList) {
                    String rowStatusAuthMember = authorityMemberDto.getRowStatus();
                    if (rowStatusAuthMember.equals("C")) {
                        iCnt_authMem += authorityMapper.insertAuthorityMember(authorityMemberDto);
                    } else if (rowStatusAuthMember.equals("D")) {
                        dCnt_authMem += authorityMapper.deleteAuthorityMember(authorityMemberDto);
                    }
                }
                uCnt_auth += authorityMapper.updateAuthority(authorityDto);
                // 상위 코드가 삭제이면 하위코드는 모두 삭제
            } else if (rowStatusAuth.equals("D")) {
                dCnt_grp += authorityMapper.deleteAuthority(authorityDto);

                // 하위코드 모두 삭제
                AuthorityMemberDto authorityMemberDto = new AuthorityMemberDto();
                authorityMemberDto.setAuthorityCd(authorityDto.getAuthorityCd());
                dCnt_authMem += authorityMapper.deleteAuthorityMember(authorityMemberDto);
            }
        }

        Map result = new HashMap();
        result.put("STATUS", "S");
        result.put("ICNT_AUTH", String.valueOf(iCnt_auth));
        result.put("ICNT_MEM", String.valueOf(iCnt_authMem));
        result.put("UCNT_AUTH", String.valueOf(uCnt_auth));
        result.put("DCNT_AUTH", String.valueOf(dCnt_grp));
        result.put("DCNT_MEM", String.valueOf(dCnt_authMem));
        return result;
    }

    private int insertAuthorityMember(AuthorityMemberDto authorityMemberDto, User user) {
        // 변경 전 권한코드 목록 조회
        List<String> oldAuthorities = userMapper.findAuthoritiesByUsername(authorityMemberDto.getMemberId());
        String oldAuths = oldAuthorities.stream()
                .collect(Collectors.joining(", "));

        int result = authorityMapper.insertAuthorityMember(authorityMemberDto);

        // 변경 후 권한코드 목록 조회
        List<String> newAuthorities = userMapper.findAuthoritiesByUsername(authorityMemberDto.getMemberId());
        String newAuths = newAuthorities.stream()
                .map(auth -> auth)
                .collect(Collectors.joining(", "));

        // 권한 변경 로그 저장
        AuthChangeLogDto logDto = new AuthChangeLogDto();
        logDto.setMemberId(authorityMemberDto.getMemberId());
        logDto.setChangerId(user.getUsername());        // 권한 변경자
        logDto.setChangeType("C");  // 추가
        logDto.setOldAuths(oldAuths);
        logDto.setNewAuths(newAuths);

        authChangeLogMapper.insertAuthChangeLog(logDto);

        return result;

    }

    private int deleteAuthorityMember(AuthorityMemberDto authorityMemberDto, User user) {
        // 변경 전 권한코드 목록 조회
        List<String> oldAuthorities = userMapper.findAuthoritiesByUsername(authorityMemberDto.getMemberId());
        String oldAuths = oldAuthorities.stream()
                .collect(Collectors.joining(", "));

        // 권한 삭제 로직 수행하고 결과 반환
        int result = authorityMapper.deleteAuthorityMember(authorityMemberDto);

        // 변경 후 권한코드 목록 조회
        List<String> newAuthorities = userMapper.findAuthoritiesByUsername(authorityMemberDto.getMemberId());
        String newAuths = newAuthorities.stream()
                .collect(Collectors.joining(", "));

        // 권한 변경 로그 저장
        AuthChangeLogDto logDto = new AuthChangeLogDto();
        logDto.setMemberId(authorityMemberDto.getMemberId());
        logDto.setChangerId(user.getUsername());        // 권한 변경자
        logDto.setChangeType("D");  // 삭제
        logDto.setOldAuths(oldAuths);
        logDto.setNewAuths(newAuths);

        authChangeLogMapper.insertAuthChangeLog(logDto);

        return result;
    }

}
