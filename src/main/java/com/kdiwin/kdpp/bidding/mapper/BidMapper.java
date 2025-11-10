package com.kdiwin.kdpp.bidding.mapper;

import com.kdiwin.kdpp.bidding.dto.*;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidSearchRequestDto;
import com.kdiwin.kdpp.domain.dto.ContPartnerDto;
import com.kdiwin.kdpp.domain.dto.EmployeeDto;
import com.kdiwin.kdpp.domain.dto.FileDto;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface BidMapper {

    int updateBidDeleteOrCancel(BidMstDto bidRegFrom);

    BidMstDto selectBidMst(String bidMsgNo);

    String selectSignKey(BidMstDto bidMstDto);

    int updateCertBidMst(BidMstDto bidMstDto);

    int updateBidCurntPersonAndDates(BidMstDto bidRegForm);

    int updateReBid(BidMstDto bidRegForm);

    List<BidDtlDto> selectBidRegPartnerList(String bidMsgNo);

    int updateBidPartnerList(@Param("bidMsgNo") String bidMsgNo, @Param("partnerId") String partnerId);

    int deleteBidPartner(@Param("bidMsgNo") String bidMsgNo, @Param("partnerId") String partnerId);

    List<EmployeeDto> selectBidRefEmpList(String bidMsgNo);

    int updateBidRefEmpList(@Param("bidMsgNo") String bidMsgNo, @Param("id") String id);

    int deleteBidRefEmp(@Param("bidMsgNo") String bidMsgNo, @Param("id") String id);

    List<FileDto> selectBidRegFileList(String bidMsgNo);

    int updateBidReg(BidMstDto bidRegForm);

    int updateBidRegForReBid(BidMstDto bidRegForm);

    int insertBidReg(BidMstDto bidRegForm);

    int selectMaxPsnr(String bidMsgNo);

    int insertBidItem(BidDtlDto bidItem);

    int updateBidItem(BidDtlDto bidItem);

    int deleteBidItem(BidDtlDto bidItem);

    int selectBidMstCount(BidSearchRequestDto bidSearchRequestDto);

    List<BidMstDto> selectBidMstList(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> selectBidItemDtlList(BidSearchRequestDto bidSearchRequestDto);

    String selectPartSpecForItemDesc(@Param("bidPart") String bidPart);

    String selectUnitForItemDesc(@Param("bidPart") String bidPart);

    String selectPriceForItemDesc(@Param("bidPart") String bidPart, @Param("bidId") String bidId);

    BidDtlDto selectDokarAndFileNmForItemDesc(@Param("bidPart") String bidPart);

    List<BidDtlDto> selectBidChartList(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> selectBidVendList(BidSearchRequestDto bidSearchRequestDto);
    
    List<BidDtlDto> selectBidPartnerNmListOrderByAmt(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> selectBidVendListOrderByAmt(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> selectAuctionChartList(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> selectBidDtlList(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> selectBidVendDtlList(BidSearchRequestDto bidSearchRequestDto);

    List<FileDto> selectBidFileList(BidSearchRequestDto bidSearchRequestDto);

    int updateBidMstForFailBid(List<BidMstDto> bidMstList);

    int updateBidMstForWinBid(BidDtlDto bidDtlDto);

    int updateVendDetailForWinBid(List<BidDtlDto> bidVendDtlList);

    BidMstDto selectPtnrBidMst(BidSearchRequestDto bidSearchRequestDto);

    ContPartnerDto selectPtnrBizNo(BidSearchRequestDto bidSearchRequestDto);

    String selectPartnerSignKey(BidMstDto bidMstDto);

    int updateBidVendForCert(BidMstDto bidMstDto);

    int updateBidVendDtl(BidDtlDto bidDtlDto);

    int updateBidVendForDecline(BidMstDto bidMstDto);

    int updateBidVendDtlForDecline(BidMstDto bidMstDto);

    int selectPtnrBidMstCount(BidSearchRequestDto bidSearchRequestDto);

    List<BidMstDto> selectPtnrBidMstList(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> selectPtnrBidDtlList(BidSearchRequestDto bidSearchRequestDto);

    List<BidDtlDto> selectPtnrAuctionChartList(BidSearchRequestDto bidSearchRequestDto);

    List<ContPartnerDto> selectBidPartnerList(BidSearchRequestDto bidSearchRequestDto);

    List<BidMstDto> selectBidMstListForExcel(BidSearchRequestDto bidSearchRequestDto);
    List<BidMstDto> selectPtnrBidMstListForExcel(BidSearchRequestDto bidSearchRequestDto);

}
