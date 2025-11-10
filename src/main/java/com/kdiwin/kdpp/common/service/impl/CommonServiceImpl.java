package com.kdiwin.kdpp.common.service.impl;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.kdiwin.kdpp.bidding.dto.BidMstDto;
import com.kdiwin.kdpp.common.dto.MemberRequestDto;
import com.kdiwin.kdpp.contract.dto.ContractRequest;
import com.kdiwin.kdpp.domain.dto.*;
import com.kdiwin.kdpp.login.mapper.UserMapper;
import org.springframework.stereotype.Service;

import com.kdiwin.kdpp.bidding.dto.BidRequest;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.CompanyRequestsDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.ContCommonCodeRequestsDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.ContPartnerRequestsDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.DeptRequestsDto;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.NextSnRequestDTO;
import com.kdiwin.kdpp.common.dto.VkuRequest.VkuSearchRequestDto;
import com.kdiwin.kdpp.common.mapper.CommonMapper;
import com.kdiwin.kdpp.common.service.CommonService;
import com.kdiwin.kdpp.common.service.SequenceService;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.system.mapper.MenuMapper;
import com.kdiwin.kdpp.system.mapper.ProgramMapper;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CommonServiceImpl implements CommonService {

    private final CommonMapper commonMapper;
    private final MenuMapper menuMapper;
    private final ProgramMapper programMapper;
    private final SequenceService sequenceService;
    private final UserMapper userMapper;

    @Override
    public List selectMenuList(User user) {
        return menuMapper.selectMenuList(user);
    }
    @Override
    public List selectProgramAuthorityList(User user) {

        return programMapper.selectProgramAuthorityList(user);
    }
    
    // 전자계약

    // 메인
    @Override
    public List<NoticeDto> getTop11Notice(CommonCodeRequestDto.NoticeRequestsDto dma_search) {
        return commonMapper.selectTop11Notice(dma_search);
    }

    @Override
    public List<ContractDto> getContMyDocs(ContractRequest.MainContractRequestDto dma_search) {
        return commonMapper.selectContMyDocs(dma_search);
    }

    @Override
    public List<BidMstDto> getBidMyDocs(BidRequest.MainBidRequestDto dma_search) {
        return commonMapper.selectBidMyDocs(dma_search);
    }

    @Override
    public List<ContCommonCodeDto> getCodeGrpList(ContCommonCodeRequestsDto dma_search) {
		return commonMapper.selectCodeGrpList(dma_search);
	}

	@Override
    public List<ContCommonCodeDto> getCommonGroupList(ContCommonCodeRequestsDto dma_search) {
		return commonMapper.selectCommonGroupList(dma_search);
	}

	@Override
    public List<ContCommonCodeDto> getContCommonCodeList(ContCommonCodeRequestsDto dma_search) {
		return commonMapper.selectContCommonCodeList(dma_search);
	}
	
	@Override
	public Map saveCommonGrpList(List<ContCommonCodeDto> contCommonCodeDto) {
		int cnt = 0;

        for (ContCommonCodeDto commonGrpCode : contCommonCodeDto) {
            cnt += commonMapper.updateContCommonGrp(commonGrpCode);
        }

        Map result = new HashMap<>();
        result.put("STATUS", "S");
        result.put("CNT", String.valueOf(cnt));
        return result;
	}
	
	@Override
	public Map saveCommonGrpCodeList(List<ContCommonCodeDto> contCommonCodeDto) {
        int cnt = 0;

        for (ContCommonCodeDto commonGrpCode : contCommonCodeDto) {
            cnt += commonMapper.updateContCommonCode(commonGrpCode);
        }

        Map result = new HashMap<>();
        result.put("STATUS", "S");
        result.put("CNT", String.valueOf(cnt));
        return result;
	}

    @Override
    public Map getUserCnt(DeptRequestsDto dma_search) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", commonMapper.selectUserCnt(dma_search));
        return map;
    }

    @Override
	public List<EmployeeDto> getUserList(DeptRequestsDto dma_search) {
		return commonMapper.selectUserList(dma_search);
	}
	
	@Override
	public List<DeptDto> getDeptList(DeptRequestsDto dma_search) {
		return commonMapper.selectDeptList(dma_search);
	}

	@Override
	public Map saveUserList(List<EmployeeDto> employeeList) {
		int iCnt = 0;
        int uCnt = 0;
        int dCnt = 0;

        for (EmployeeDto employee : employeeList) {
            String rowStatus = employee.getRowStatus();
            if (rowStatus.equals("C")) {
                iCnt += commonMapper.insertUserList(employee);
            } else if (rowStatus.equals("U")) {
                uCnt += commonMapper.updateUserList(employee);
            }
        }

        Map result = new HashMap<>();
        result.put("STATUS", "S");
        result.put("ICNT", String.valueOf(iCnt));
        result.put("UCNT", String.valueOf(uCnt));
        result.put("DCNT", String.valueOf(dCnt));
        return result;
	}

    @Override
    public List<EmployeeDto> getUserListForExcel(DeptRequestsDto deptRequestsDto) {
        return commonMapper.selectUserListForExcel(deptRequestsDto);
    }

    @Override
    public Map getCompanyCnt(CompanyRequestsDto dma_search) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", commonMapper.selectCompanyCnt(dma_search));
        return map;
    }

    @Override
	public List<CompanyDto> getCompanyList(CompanyRequestsDto dmaCompany) {
		return commonMapper.selectCompanyList(dmaCompany);
	}
	
	@Override
	public Map saveCompanyList(List<CompanyDto> companyDtos) {
		int iCnt = 0;
		int uCnt = 0;
		
		for (CompanyDto company :  companyDtos) {
			String rowStatus = company.getRowStatus();
			if (rowStatus.equals("C")) {
				iCnt += commonMapper.insertCompany(company);
			} else if (rowStatus.equals("U")) {
				uCnt += commonMapper.updateCompany(company);
			}
		}
		
		Map result = new HashMap<>();
		result.put("STATUS", "S");
		result.put("ICNT", String.valueOf(iCnt));
        result.put("UCNT", String.valueOf(uCnt));
        
        return result;
	}

    @Override
    public Map getNoticeCnt(CommonCodeRequestDto.NoticeRequestsDto dma_search) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", commonMapper.selectNoticeCnt(dma_search));
        return map;
    }

    @Override
    public List<NoticeDto> getNoticeList(CommonCodeRequestDto.NoticeRequestsDto dma_search) {
        return commonMapper.selectNoticeList(dma_search);
    }

    @Override
    public NoticeDto getNoticeDtl(CommonCodeRequestDto.NoticeRequestsDto dma_search) {
        return commonMapper.selectNoticeDtl(dma_search);
    }

    @Override
    public Map saveNotice(NoticeDto dma_notice) {
        String boardIdx = dma_notice.getBoardIdx();
        if (boardIdx == null || boardIdx.isEmpty()) {
            NextSnRequestDTO nextSnRequestDTO = new NextSnRequestDTO();
            nextSnRequestDTO.setBspCd("AA");
            nextSnRequestDTO.setCdInd("MGNO");
            nextSnRequestDTO.setSnInd("BB");

            NextSnResponseDto nextSnResponseDto = sequenceService.getNextSn(nextSnRequestDTO);
            boardIdx = nextSnResponseDto.getNextSn();
            dma_notice.setBoardIdx(boardIdx);

            commonMapper.insertNotice(dma_notice);
        } else {
            commonMapper.updateNotice(dma_notice);
        }

        Map result = new HashMap<>();
        result.put("STATUS", "S");
        result.put("boardIdx", boardIdx);

        return result;
    }

    @Override
    public Map saveNoticeDelete(NoticeDto dmaNotice) {
        commonMapper.deleteNotice(dmaNotice);

        Map result = new HashMap<>();
        result.put("STATUS", "S");
        return result;
    }

    @Override
    public List<NoticeDto> getNoticeListForExcel(CommonCodeRequestDto.NoticeRequestsDto dma_search) {
        return commonMapper.selectNoticeListForExcel(dma_search);
    }

    // 협력사관리
    @Override
    public Map getPartnerCnt(ContPartnerRequestsDto dma_search) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", commonMapper.selectPartnerCnt(dma_search));
        return map;
    }

    @Override
    public List<ContPartnerDto> getPartnerList(ContPartnerRequestsDto dma_search) {
        return commonMapper.selectPartnerList(dma_search);
    }

    @Override
    public Map savePartnerList(List<ContPartnerDto> dlt_partner) {
        int iCnt = 0;
        int uCnt = 0;

        for (ContPartnerDto partner :  dlt_partner) {
            String rowStatus = partner.getRowStatus();
            if (rowStatus.equals("C")) {
                iCnt += commonMapper.insertPartner(partner);
            } else if (rowStatus.equals("U")) {
                uCnt += commonMapper.updatePartner(partner);
            }
        }

        Map result = new HashMap<>();
        result.put("STATUS", "S");
        result.put("ICNT", String.valueOf(iCnt));
        result.put("UCNT", String.valueOf(uCnt));

        return result;
    }

    @Override
    public List<ContPartnerDto> getPartnerListForExcel(ContPartnerRequestsDto dma_search) {
        return commonMapper.selectPartnerListForExcel(dma_search);
    }

    @Override
    public List<CompanyDto> getContInfoList(BidRequest.BidSearchRequestDto bidSearchRequestDto) {
        return commonMapper.selectContInfoList(bidSearchRequestDto);
    }

    @Override
    public List<EmployeeDto> getEmpInfoList(BidRequest.BidSearchRequestDto bidSearchRequestDto) {
        return commonMapper.selectEmpInfoList(bidSearchRequestDto);
    }

    @Override
    public List selectCodeList(Map commonCode) {
        return commonMapper.selectCodeList(commonCode);
    }
    
    @Override
    public List selectElecCommonCodeList(Map commonCode) {
        return commonMapper.selectElecCommonCodeList(commonCode);
    }

    @Override
    public Map getMemberCnt(MemberRequestDto.MemberSearchRequestDto memberSearchRequestDto) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", commonMapper.selectMemberCnt(memberSearchRequestDto));
        return map;
    }

    @Override
    public List<MemberDto> getMemberList(MemberRequestDto.MemberSearchRequestDto memberSearchRequestDto) {
        return commonMapper.selectMemberList(memberSearchRequestDto);
    }

    @Override
    public Map saveMemberList(List<MemberDto> memberList) {

        int cnt = 0;

        for (MemberDto member : memberList) {
            cnt += commonMapper.updateMemberList(member);
            userMapper.insertMemberAuthority(member.getMemberId(), member.getAuthorityCd());
        }

        Map result = new HashMap<>();
        result.put("STATUS", "S");
        result.put("CNT", String.valueOf(cnt));
        return result;
    }
}
