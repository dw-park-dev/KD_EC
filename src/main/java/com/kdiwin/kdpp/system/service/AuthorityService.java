package com.kdiwin.kdpp.system.service;

import com.kdiwin.kdpp.domain.dto.AuthorityDto;
import com.kdiwin.kdpp.domain.dto.MemberDto;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.system.dto.AuthorityMemberDto;
import com.kdiwin.kdpp.system.dto.AuthorityRequest;

import java.util.List;
import java.util.Map;


public interface AuthorityService {

    List<AuthorityDto> getAuthorityList(AuthorityRequest.AuthorityRequestDto dmaSearch);

    List<AuthorityDto> getAuthoritySearchItem();

    List<AuthorityMemberDto> getAuthorityMemberList(AuthorityRequest.AuthorityMemberRequestDto dmaAuthority);

    List<MemberDto> getExcludeAuthorityMemberList(AuthorityRequest.ExcludeAuthorityMemberRequesDto dmaSearch);

    Map saveAuthority(List<AuthorityDto> authorityDtoList);

    Map saveAuthorityMember(List<AuthorityMemberDto> authorityMemberDtoList, User user);

    Map saveAuthorityAll(List<AuthorityDto> authorityDtoList, List<AuthorityMemberDto> authorityMemberDtoList, User user);
}
