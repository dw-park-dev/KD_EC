package com.kdiwin.kdpp.bidding.service.impl;

import com.kdiwin.kdpp.bidding.dto.*;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidItemRequest;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidItemDescRequest;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidSearchRequestDto;
import com.kdiwin.kdpp.bidding.mapper.BidMapper;
import com.kdiwin.kdpp.bidding.service.BidService;
import com.kdiwin.kdpp.common.dto.CommonCodeRequestDto.NextSnRequestDTO;
import com.kdiwin.kdpp.common.service.SequenceService;
import com.kdiwin.kdpp.domain.dto.ContPartnerDto;
import com.kdiwin.kdpp.domain.dto.EmployeeDto;
import com.kdiwin.kdpp.domain.dto.FileDto;
import com.kdiwin.kdpp.domain.dto.NextSnResponseDto;
import com.kdiwin.kdpp.login.dto.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class BidServiceImpl implements BidService {

    private final BidMapper bidMapper;
    
    private final SequenceService sequenceService;

    @Override
    @Transactional(readOnly = true)
    public BidMstDto getBidMst(String bidMsgNo) {
        return bidMapper.selectBidMst(bidMsgNo);
    }

    @Override
    @Transactional
    public Map getNextBidMsgNo() {
        NextSnRequestDTO nextSnRequestDto = new NextSnRequestDTO();
        nextSnRequestDto.setBspCd("BB");
        nextSnRequestDto.setCdInd("MGNO");
        nextSnRequestDto.setSnInd("KD");
        
        NextSnResponseDto nextSnResponseDto = sequenceService.getNextSn(nextSnRequestDto);

        Map<String, Object> map = new HashMap<>();
        map.put("bidMsgNo", nextSnResponseDto.getNextSn());

        return map;
    }

    @Override
    @Transactional
    public boolean saveBidDeleteOrCancel(BidMstDto bidRegForm) {
        int cnt = bidMapper.updateBidDeleteOrCancel(bidRegForm);
        return cnt > 0;
    }

    @Override
    public boolean saveCertBidMst(BidMstDto bidMstDto) {
        String regSignKey = bidMapper.selectSignKey(bidMstDto);
        int cnt =  0;
        if (bidMstDto.getSignkeyKd().equals(regSignKey)) {
            cnt = bidMapper.updateCertBidMst(bidMstDto);
        } else {
            throw new IllegalStateException("등록된 공인인증이 아닙니다.");
        }
        return cnt > 0;
    }

    @Override
    @Transactional
    public boolean saveBidCurntPersonAndDates(BidMstDto bidRegForm) {
        String bidSts = bidRegForm.getBidSts();

        if (List.of("C", "D", "F", "G", "Z").contains(bidSts)) {
            BidMstDto currentBidMstInfo = bidMapper.selectBidMst(bidRegForm.getBidMsgNo());

            boolean isChanged =
                !Objects.equals(currentBidMstInfo.getBidDay(), bidRegForm.getBidDay()) ||
                !Objects.equals(currentBidMstInfo.getBidOpenDay(), bidRegForm.getBidOpenDay()) ||
                !Objects.equals(currentBidMstInfo.getBidFromDay(), bidRegForm.getBidFromDay()) ||
                !Objects.equals(currentBidMstInfo.getBidToDay(), bidRegForm.getBidToDay()) ||
                !Objects.equals(currentBidMstInfo.getBidTime(), bidRegForm.getBidTime());

            if (isChanged) {
                throw new IllegalStateException("일자 또는 시간을 수정할 수 없는 상태입니다.");
            }
        }

        int cnt = bidMapper.updateBidCurntPersonAndDates(bidRegForm);
        return cnt > 0;
    }

    @Override
    @Transactional
    public boolean saveReBid(BidMstDto bidRegForm) {
        int cnt = bidMapper.updateReBid(bidRegForm);
        return cnt > 0;
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidDtlDto> getBidRegPartnerList(String bidMsgNo) {
        return bidMapper.selectBidRegPartnerList(bidMsgNo);
    }

    @Override
    @Transactional
    public boolean saveBidPartnerList(String bidMsgNo, List<ContPartnerDto> bidPartnerList) {
        int uCnt = 0;
        int dCnt = 0;

        for (ContPartnerDto partner: bidPartnerList) {
            String rowStatus = partner.getRowStatus();
            if (rowStatus.equals("E")) {
                dCnt += bidMapper.deleteBidPartner(bidMsgNo, partner.getPartnerId());
            } else {
                uCnt += bidMapper.updateBidPartnerList(bidMsgNo, partner.getPartnerId());
            }
        }
        return uCnt > 0 || dCnt > 0;
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDto> getBidRefEmpList(String bidMsgNo) {
        return bidMapper.selectBidRefEmpList(bidMsgNo);
    }

    @Override
    @Transactional
    public boolean saveBidRefEmpList(String bidMsgNo, List<EmployeeDto> refEmpList) {
        int uCnt = 0;
        int dCnt = 0;

        for (EmployeeDto employee : refEmpList) {
            String rowStatus = employee.getRowStatus();
            if (rowStatus.equals("E")) {
                dCnt += bidMapper.deleteBidRefEmp(bidMsgNo, employee.getId());
            } else {
                uCnt += bidMapper.updateBidRefEmpList(bidMsgNo, employee.getId());
            }
        }
        return uCnt > 0 || dCnt > 0;
    }

    @Override
    @Transactional(readOnly = true)
    public List<FileDto> getBidRegFileList(String bidMsgNo) {
        return bidMapper.selectBidRegFileList(bidMsgNo);
    }

    @Override
    @Transactional
    public boolean saveBidReg(BidMstDto bidRegForm) {
        BidSearchRequestDto bidSearchRequestDto = new BidSearchRequestDto();
        bidSearchRequestDto.setBidMsgNo(bidRegForm.getBidMsgNo());
        int mstCnt = bidMapper.selectBidMstCount(bidSearchRequestDto);
        int cnt = 0;
        if (mstCnt > 0) {
            String bidSts = bidRegForm.getBidSts();
            switch (bidSts) {
                case "A": // 작성중
                    cnt = bidMapper.updateBidReg(bidRegForm);
                    break;
                case "E": // 재입찰
                    cnt = bidMapper.updateBidRegForReBid(bidRegForm);
                    break;
                default:
                    throw new RuntimeException();
            }
        } else {
            cnt = bidMapper.insertBidReg(bidRegForm);
        }

        return cnt > 0;
    }

    @Override
    @Transactional
    public boolean saveBidItemList(String bidMsgNo, List<BidDtlDto> bidItemList) {
        int iCnt = 0;
        int uCnt = 0;
        int dCnt = 0;

        for (BidDtlDto item : bidItemList) {
            String rowStatus = item.getRowStatus();

            if (rowStatus.equals("C")) {
                item.setBidMsgNo(bidMsgNo);
                int nextPsnr = bidMapper.selectMaxPsnr(bidMsgNo) + 1;
                item.setPsnr(String.valueOf(nextPsnr));

                iCnt += bidMapper.insertBidItem(item);
            } else if (rowStatus.equals("U")) {
                uCnt += bidMapper.updateBidItem(item);
            } else if (rowStatus.equals("E")) {
                dCnt += bidMapper.deleteBidItem(item);
            }
        }
        return iCnt > 0 || uCnt > 0 || dCnt > 0;
    }

    @Override
    @Transactional(readOnly = true)
    public Map getBidMstCount(BidSearchRequestDto bidSearchRequestDto) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", bidMapper.selectBidMstCount(bidSearchRequestDto));
        return map;
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidMstDto> getBidMstList(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectBidMstList(bidSearchRequestDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidDtlDto> getBidItemDtlList(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectBidItemDtlList(bidSearchRequestDto);
    }

    @Override
    @Transactional(readOnly = true)
    public BidDtlDto getBidItemDesc(BidItemDescRequest bidItemDescRequest) {
        String bidPart = bidItemDescRequest.getDma_bidItemDesc().getBidPart();
        String bidId = bidItemDescRequest.getDma_bidRegForm().getBidId();

        String partSpec = bidMapper.selectPartSpecForItemDesc(bidPart);
        String unit = bidMapper.selectUnitForItemDesc(bidPart);
        String price = bidMapper.selectPriceForItemDesc(bidPart, bidId);
        BidDtlDto bidDtlDto = bidMapper.selectDokarAndFileNmForItemDesc(bidPart);

        if (bidDtlDto == null) {
            bidDtlDto = new BidDtlDto();
        }
        if (bidPart != null) bidDtlDto.setBidPart(bidPart);
        if (partSpec != null) bidDtlDto.setBidPartSpec(partSpec);
        if (unit != null) bidDtlDto.setUnit(unit);
        if (price != null) bidDtlDto.setBasicPrice(price);

        return bidDtlDto;
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidDtlDto> getBidChartList(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectBidChartList(bidSearchRequestDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidDtlDto> getBidVendList(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectBidVendList(bidSearchRequestDto);
    }
    
	@Override
    @Transactional(readOnly = true)
	public List<BidDtlDto> getBidPartnerNmListOrderByAmt(BidSearchRequestDto bidSearchRequestDto) {
		return bidMapper.selectBidPartnerNmListOrderByAmt(bidSearchRequestDto);
	}

    @Override
    @Transactional(readOnly = true)
    public List<BidDtlDto> getBidVendListOrderByAmt(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectBidVendListOrderByAmt(bidSearchRequestDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidDtlDto> getBidAuctionChartList(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectAuctionChartList(bidSearchRequestDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidDtlDto> getBidDtlList(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectBidDtlList(bidSearchRequestDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidDtlDto> getBidVendDtlList(BidSearchRequestDto bidSearchRequestDto) {
		return bidMapper.selectBidVendDtlList(bidSearchRequestDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<FileDto> getBidFileList(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectBidFileList(bidSearchRequestDto);
    }

    @Override
    @Transactional
    public boolean saveFailBid(List<BidMstDto> bidMstList) {
        int cnt = bidMapper.updateBidMstForFailBid(bidMstList);
        return cnt > 0;
    }

    @Override
    @Transactional
    public boolean saveWinBid(List<BidDtlDto> bidVendList) {
        // 거래처 낙찰 처리
        int dCnt = bidMapper.updateVendDetailForWinBid(bidVendList);
        if (dCnt <= 0) {
            throw new RuntimeException();
        }
        // DTL 업데이트 후 MST 상태값 업데이트
        int mCnt = bidMapper.updateBidMstForWinBid(bidVendList.get(0));
        if (mCnt <= 0) {
            throw new RuntimeException();
        }
        return true;
    }

    @Override
    @Transactional(readOnly = true)
    public BidMstDto getPtnrBidMst(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectPtnrBidMst(bidSearchRequestDto);
    }

    @Override
    @Transactional(readOnly = true)
    public ContPartnerDto getPtnrBizNo(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectPtnrBizNo(bidSearchRequestDto);
    }

    @Override
    @Transactional
    public boolean saveBidVendForCert(BidMstDto bidMstDto) {
        int cnt = 0;
        String regPartnerSignKey = bidMapper.selectPartnerSignKey(bidMstDto);
        if (bidMstDto.getSignKeyPartner().equals(regPartnerSignKey)) {
            cnt += bidMapper.updateBidVendForCert(bidMstDto);
        } else {
            throw new IllegalStateException("등록된 공인인증이 아닙니다.");
        }
        return cnt > 0;
    }

    @Override
    @Transactional
    public boolean saveBidVendDtl(List<BidDtlDto> bidItemList) {
        int cnt = 0;
        for (BidDtlDto bidDtlDto : bidItemList) {

            if (bidDtlDto.getBidPrice() == null || bidDtlDto.getBidPrice().trim().isEmpty()) {
            bidDtlDto.setBidPrice("0");
            }

            cnt += bidMapper.updateBidVendDtl(bidDtlDto);
        }
        return cnt > 0;
    }

    @Override
    @Transactional
    public boolean saveBidVendForDecline(BidMstDto bidMstDto) {
        int mCnt = 0;
        int dCnt = 0;

        mCnt = bidMapper.updateBidVendForDecline(bidMstDto);
        if (mCnt <= 0) {
            throw new RuntimeException();
        }

        dCnt = bidMapper.updateBidVendDtlForDecline(bidMstDto);
//        if (dCnt <= 0) {
//            throw new RuntimeException();
//        }

        return true;
    }

    @Override
    @Transactional(readOnly = true)
    public Map getPtnrBidMstCount(BidSearchRequestDto bidSearchRequestDto) {
        Map<String, Object> map = new HashMap<>();
        map.put("totalCnt", bidMapper.selectPtnrBidMstCount(bidSearchRequestDto));
        return map;
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidMstDto> getPtnrBidMstList(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectPtnrBidMstList(bidSearchRequestDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidDtlDto> getPtnrBidDtlList(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectPtnrBidDtlList(bidSearchRequestDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidDtlDto> getPtnrAuctionChartList(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectPtnrAuctionChartList(bidSearchRequestDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ContPartnerDto> getBidPartnerList(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectBidPartnerList(bidSearchRequestDto);
    }

    @Override
    public List<BidMstDto> getBidMstListForExcel(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectBidMstListForExcel(bidSearchRequestDto);
    }

    @Override
    public List<BidMstDto> getPtnrBidMstListForExcel(BidSearchRequestDto bidSearchRequestDto) {
        return bidMapper.selectPtnrBidMstListForExcel(bidSearchRequestDto);
    }
}
