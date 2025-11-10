package com.kdiwin.kdpp.bidding.service;

import com.kdiwin.kdpp.bidding.dto.*;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidItemRequest;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidItemDescRequest;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidSearchRequestDto;
import com.kdiwin.kdpp.domain.dto.ContPartnerDto;
import com.kdiwin.kdpp.domain.dto.EmployeeDto;
import com.kdiwin.kdpp.domain.dto.FileDto;
import com.kdiwin.kdpp.login.dto.User;

import java.util.List;
import java.util.Map;

public interface BidService {

    BidMstDto getBidMst(String bidMsgNo);

    Map getNextBidMsgNo();

    boolean saveBidDeleteOrCancel(BidMstDto bidRegForm);

    boolean saveCertBidMst(BidMstDto bidMstDto);

    boolean saveBidCurntPersonAndDates(BidMstDto bidRegForm);

    boolean saveReBid(BidMstDto bidRegForm);

    List<BidDtlDto> getBidRegPartnerList(String bidMsgNo);

    boolean saveBidPartnerList(String bidMsgNo, List<ContPartnerDto> bidPartnerList);

    List<EmployeeDto> getBidRefEmpList(String bidMsgNo);

    boolean saveBidRefEmpList(String bidMsgNo, List<EmployeeDto> refEmpList);

    List<FileDto> getBidRegFileList(String bidMsgNo);

    boolean saveBidReg(BidMstDto bidRegForm);

    boolean saveBidItemList(String bidMsgNo, List<BidDtlDto> bidItemList);

    Map getBidMstCount(BidSearchRequestDto bidSearchRequestDto);

    List<BidMstDto> getBidMstList(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> getBidItemDtlList(BidSearchRequestDto bidSearchRequestDto);

    BidDtlDto getBidItemDesc(BidItemDescRequest bidItemDescRequest);

    List<BidDtlDto> getBidChartList(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> getBidVendList(BidSearchRequestDto bidSearchRequestDto);
    
    List<BidDtlDto> getBidPartnerNmListOrderByAmt(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> getBidVendListOrderByAmt(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> getBidAuctionChartList(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> getBidDtlList(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> getBidVendDtlList(BidSearchRequestDto bidSearchRequestDto);

    List<FileDto> getBidFileList(BidSearchRequestDto bidSearchRequestDto);

    boolean saveFailBid(List<BidMstDto> bidMstList);

    boolean saveWinBid(List<BidDtlDto> bidVendDtoList);

    BidMstDto getPtnrBidMst(BidSearchRequestDto bidSearchRequestDto);

    ContPartnerDto getPtnrBizNo(BidSearchRequestDto bidSearchRequestDto);

    boolean saveBidVendForCert(BidMstDto bidMstDto);

    boolean saveBidVendDtl(List<BidDtlDto> bidItemList);

    boolean saveBidVendForDecline(BidMstDto bidMstDto);

    Map getPtnrBidMstCount(BidSearchRequestDto bidSearchRequestDto);

    List<BidMstDto> getPtnrBidMstList(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> getPtnrBidDtlList(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> getPtnrAuctionChartList(BidSearchRequestDto bidSearchRequestDto);

    List<ContPartnerDto> getBidPartnerList(BidSearchRequestDto bidSearchRequestDto);

    List<BidMstDto> getBidMstListForExcel(BidSearchRequestDto bidSearchRequestDto);

    List<BidMstDto> getPtnrBidMstListForExcel(BidSearchRequestDto bidSearchRequestDto);
}
