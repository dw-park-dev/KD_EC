package com.kdiwin.kdpp.system.mapper;

import com.kdiwin.kdpp.domain.dto.AuthorityDto;
import com.kdiwin.kdpp.domain.dto.MemberDto;
import com.kdiwin.kdpp.system.dto.AuthorityMemberDto;
import com.kdiwin.kdpp.system.dto.AuthorityRequest;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface AuthorityMapper {
    List<AuthorityDto> selectAuthorityList(AuthorityRequest.AuthorityRequestDto authorityRequestDto);

    List<AuthorityDto> selectAuthoritySearchItem();

    List<AuthorityMemberDto> selectAuthorityMemberList(AuthorityRequest.AuthorityMemberRequestDto authorityMemberRequestDto);

    List<MemberDto> selectExcludeAuthorityMemberList(AuthorityRequest.ExcludeAuthorityMemberRequesDto excludeAuthorityMemberRequesDto);

    int insertAuthority(AuthorityDto authorityDto);

    int updateAuthority(AuthorityDto authorityDto);

    int deleteAuthority(AuthorityDto authorityDto);

    int insertAuthorityMember(AuthorityMemberDto authorityMemberDto);

    int deleteAuthorityMember(AuthorityMemberDto authorityMemberDto);
}
