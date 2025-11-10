package com.kdiwin.kdpp.bidding.controller;

import com.kdiwin.kdpp.bidding.dto.BidMstDto;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidItemRequest;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidItemDescRequest;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidRegRequest;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidSearchRequest;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidSearchRequestDto;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidWinMstRequest;
import com.kdiwin.kdpp.bidding.dto.BidRequest.BidWinVendRequest;
import com.kdiwin.kdpp.bidding.dto.BidDtlDto;
import com.kdiwin.kdpp.bidding.service.BidService;
import com.kdiwin.kdpp.domain.dto.ContPartnerDto;
import com.kdiwin.kdpp.domain.dto.EmployeeDto;
import com.kdiwin.kdpp.domain.dto.FileDto;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.util.Result;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Slf4j
@Controller
@RequiredArgsConstructor
@RequestMapping("/api/bidding")
public class BidController {

    private final BidService bidService;

    @PostMapping("/getBidInfo")
    @ResponseBody
    public Map<String, Object> getBidInfo(@RequestBody BidRegRequest bidRegRequest) {
        Result result = new Result();
        try {
            String bidMsgNo = bidRegRequest.getDma_bidRegForm().getBidMsgNo();
            BidSearchRequestDto bidSearchRequestDto = new BidSearchRequestDto();
            bidSearchRequestDto.setBidMsgNo(bidMsgNo);
        	
            result.setData("dma_bidRegForm", bidService.getBidMst(bidMsgNo));
            result.setData("dlt_bidItemList", bidService.getBidItemDtlList(bidSearchRequestDto));
            result.setData("dlt_bidPartnerList", bidService.getBidRegPartnerList(bidMsgNo));
            result.setData("dlt_refEmpList", bidService.getBidRefEmpList(bidMsgNo));
            result.setData("dlt_bidFileList", bidService.getBidRegFileList(bidMsgNo));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰 정보를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getNextBidMsgNo")
    @ResponseBody
    public Map<String, Object> getNextBidMsgNo() {
        Result result = new Result();
        try {
            result.setData("dma_bidRegForm", bidService.getNextBidMsgNo());
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "새로운 입찰관리번호를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveBidDeleteOrCancel")
    @ResponseBody
    public Map<String, Object> saveBidDeleteOrCancel(@RequestBody BidRegRequest bidRegRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidRegRequest.getDma_bidRegForm().setEmpNo(user.getUsername());
        try {
            boolean isUpdated = bidService.saveBidDeleteOrCancel(bidRegRequest.getDma_bidRegForm());
            if (!isUpdated) {
                throw new RuntimeException();
            }
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "삭제/취소 처리 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveCertBidMst")
    @ResponseBody
    public Map<String, Object> saveCertBidMst(@RequestBody BidRegRequest bidRegRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidRegRequest.getDma_bidRegForm().setEmpNo(user.getUsername());
        try {
            boolean isUpdated = bidService.saveCertBidMst(bidRegRequest.getDma_bidRegForm());
            if (!isUpdated) {
                throw new RuntimeException();
            }
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "전자입찰 공인인증 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveBidCurntPersonAndDates")
    @ResponseBody
    public Map<String, Object> saveBidCurntPersonAndDates(@RequestBody BidRegRequest bidRegRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidRegRequest.getDma_bidRegForm().setEmpNo(user.getUsername());
        try {
            boolean isUpdated = bidService.saveBidCurntPersonAndDates(bidRegRequest.getDma_bidRegForm());
            if (!isUpdated) {
                throw new RuntimeException();
            }
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "담당/마감 수정 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveReBid")
    @ResponseBody
    public Map<String, Object> saveReBid(@RequestBody BidRegRequest bidRegRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidRegRequest.getDma_bidRegForm().setEmpNo(user.getUsername());
        try {
            boolean isUpdated = bidService.saveReBid(bidRegRequest.getDma_bidRegForm());
            if (!isUpdated) {
                throw new RuntimeException();
            }
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "재입찰 처리 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveBidPartnerList")
    @ResponseBody
    public Map<String, Object> saveBidPartnerList(@RequestBody BidRegRequest bidRegRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            bidRegRequest.getDma_bidRegForm().setEmpNo(user.getUsername());
            BidMstDto bidRegForm = bidRegRequest.getDma_bidRegForm();
            List<ContPartnerDto> bidPartnerList = bidRegRequest.getDlt_bidPartnerList();

            if (!bidPartnerList.isEmpty()) {
                boolean isUpdated = bidService.saveBidPartnerList(bidRegForm.getBidMsgNo(), bidPartnerList);
                if (!isUpdated) {
                    throw new RuntimeException();
                }
            }
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰대상 거래처를 저장하는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveRefEmpList")
    @ResponseBody
    public Map<String, Object> saveRefEmpList(@RequestBody BidRegRequest bidRegRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            bidRegRequest.getDma_bidRegForm().setEmpNo(user.getUsername());
            BidMstDto bidRegForm = bidRegRequest.getDma_bidRegForm();
            List<EmployeeDto> refEmpList = bidRegRequest.getDlt_refEmpList();

            if (!refEmpList.isEmpty()) {
                boolean isUpdated = bidService.saveBidRefEmpList(bidRegForm.getBidMsgNo(), refEmpList);
                if (!isUpdated) {
                    throw new RuntimeException();
                }
            }
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "참조사원을 저장하는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }



    @PostMapping("/saveBidReg")
    @ResponseBody
    public Map<String, Object> saveBidReg(@RequestBody BidRegRequest bidRegRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        List<String> failMessages = new ArrayList<>();
        try {
            bidRegRequest.getDma_bidRegForm().setEmpNo(user.getUsername());
            BidMstDto bidRegForm = bidRegRequest.getDma_bidRegForm();

            if (!bidService.saveBidReg(bidRegForm)) {
                failMessages.add("입찰 기본정보 저장 실패");
            }

            if (!bidRegRequest.getDlt_bidItemList().isEmpty()) {
                bidRegRequest.getDlt_bidItemList().forEach(bidDtlDto -> bidDtlDto.setEmpNo(user.getUsername()));
                if (!bidService.saveBidItemList(bidRegForm.getBidMsgNo(), bidRegRequest.getDlt_bidItemList())) {
                     failMessages.add("입찰대상 품목 저장 실패");
                }
            }
            // 250630 입찰대상 거래처, 참조사원 추가/삭제 로직 수정
//            if (!bidRegRequest.getDlt_bidPartnerList().isEmpty()) {
//                if (!bidService.saveBidPartnerList(bidRegForm.getBidMsgNo(), bidRegRequest.getDlt_bidPartnerList())) {
//                    failMessages.add("입찰대상 거래처 저장 실패");
//                }
//            }

//            if (!bidRegRequest.getDlt_refEmpList().isEmpty()) {
//                if (!bidService.saveBidRefEmpList(bidRegForm.getBidMsgNo(), bidRegRequest.getDlt_refEmpList())) {
//                    failMessages.add("참조사원 저장 실패");
//                }
//            }

            if (failMessages.isEmpty()) {
                result.setStatus(Result.STATUS_SUCESS);
            } else {
                result.setMsg(Result.STATUS_ERROR, String.join(", ", failMessages));
            }
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰 정보를 저장하는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getBidMstList")
    @ResponseBody
    public Map<String, Object> getBidMstList(@RequestBody BidSearchRequest bidSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidSearchRequest.getDma_search().setEmpNo(user.getUsername());
        try {
            result.setData("dma_totalCnt", bidService.getBidMstCount(bidSearchRequest.getDma_search()));
            result.setData("dlt_bidMstList", bidService.getBidMstList(bidSearchRequest.getDma_search()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getBidItemDtlList")
    @ResponseBody
    public Map<String, Object> getBidItemDtlList(@RequestBody BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_bidItemDtlList", bidService.getBidItemDtlList(bidSearchRequest.getDma_dtlSearch()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰 상세 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getBidItemDesc")
    @ResponseBody
    public Map<String, Object> getBidItemDesc(@RequestBody BidItemDescRequest bidItemDescRequest) {
        Result result = new Result();
        try {
            BidDtlDto bidDtlDto = bidService.getBidItemDesc(bidItemDescRequest);
            result.setData("dma_bidItemDesc", bidDtlDto);
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰 상세 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }
    
    @PostMapping("/getBidChartList")
    @ResponseBody
    public Map<String, Object> getBidChartList(@RequestBody BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_bidChartList", bidService.getBidChartList(bidSearchRequest.getDma_dtlSearch()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰 현황 차트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getBidVendList")
    @ResponseBody
    public Map<String, Object> getBidVendList(@RequestBody BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
            List<BidDtlDto> bidVendList = bidService.getBidVendList(bidSearchRequest.getDma_dtlSearch());
            result.setData("dlt_bidVendList", bidVendList);
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰 업체 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getBidVendListOrderByAmt")
    @ResponseBody
    public Map<String, Object> getBidVendListOrderByAmt(@RequestBody BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
        	List<BidDtlDto> bidPartnerNmList = bidService.getBidPartnerNmListOrderByAmt(bidSearchRequest.getDma_dtlSearch());
            List<BidDtlDto> bidVendList = bidService.getBidVendListOrderByAmt(bidSearchRequest.getDma_dtlSearch());
            result.setData("dlt_bidPartnerNmList", bidPartnerNmList);
            result.setData("dlt_bidVendList", bidVendList);
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰 업체 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getBidAuctionChartList")
    @ResponseBody
    public Map<String, Object> getBidAuctionChartList(@RequestBody BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_bidAuctionChartList", bidService.getBidAuctionChartList(bidSearchRequest.getDma_dtlSearch()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "옥션 차트 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getBidDtlList")
    @ResponseBody
    public Map<String, Object> getBidDtlList(@RequestBody BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_bidDtlList", bidService.getBidDtlList(bidSearchRequest.getDma_dtlSearch()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰 내역을 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getBidVendDtlList")
    @ResponseBody
    public Map<String, Object> getBidVendDtlList(@RequestBody BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_bidVendDtlList", bidService.getBidVendDtlList(bidSearchRequest.getDma_dtlSearch()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰 업체 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }


    @PostMapping("/getBidFileList")
    @ResponseBody
    public Map<String, Object> getBidFileList(@RequestBody BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
            List<FileDto> bidFileList = bidService.getBidFileList(bidSearchRequest.getDma_dtlSearch());
            result.setData("dlt_bidFileList", bidFileList);
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "파일 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveFailBid")
    @ResponseBody
    public Map<String, Object> saveFailBid(@RequestBody BidWinMstRequest bidWinMstRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidWinMstRequest.getDlt_bidMstList().forEach(bidMstDto -> bidMstDto.setEmpNo(user.getUsername()));
        try {
            boolean isUpdated = bidService.saveFailBid(bidWinMstRequest.getDlt_bidMstList());
            if (!isUpdated) {
                throw new RuntimeException();
            }
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "유찰 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveWinBid")
    @ResponseBody
    public Map<String, Object> saveWinBid(@RequestBody BidWinVendRequest bidWinVendRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidWinVendRequest.getDlt_bidVendDtlList().forEach(bidMstDto -> bidMstDto.setEmpNo(user.getUsername()));
        try {
            boolean isUpdated = bidService.saveWinBid(bidWinVendRequest.getDlt_bidVendDtlList());
            if (!isUpdated) {
                throw new RuntimeException();
            }
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "낙찰 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveBidVendForCert")
    @ResponseBody
    public Map<String, Object> saveBidVendForCert(@RequestBody BidRegRequest bidRegRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidRegRequest.getDma_bidRegForm().setEmpNo(user.getUsername());
        try {
            boolean isUpdated = bidService.saveBidVendForCert(bidRegRequest.getDma_bidRegForm());
            if (!isUpdated) {
                throw new RuntimeException();
            }
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR,
                (e.getMessage() == null || e.getMessage().isEmpty())
                    ? "협력사 입찰등록 공인인증(응찰) 도중 오류가 발생하였습니다."
                    : e.getMessage()
            );
        }
        return result.getResult();
    }

    @PostMapping("/saveBidVendDtl")
    @ResponseBody
    public Map<String, Object> saveBidVendDtl(@RequestBody BidItemRequest bidItemRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            boolean isUpdated = bidService.saveBidVendDtl(bidItemRequest.getDlt_bidItemList());
            if (!isUpdated) {
                throw new RuntimeException();
            }
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "협력사 입찰등록 공인인증(응찰) 응찰가 저장 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/saveBidVendForDecline")
    @ResponseBody
    public Map<String, Object> saveBidVendForDecline(@RequestBody BidRegRequest bidRegRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        try {
            boolean isUpdated = bidService.saveBidVendForDecline(bidRegRequest.getDma_bidRegForm());
            if (!isUpdated) {
                throw new RuntimeException();
            }
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(result.STATUS_ERROR, "협력사 입찰포기 처리 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getPtnrBidInfo")
    @ResponseBody
    public Map<String, Object> getPtnrBidInfo(@RequestBody BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
            result.setData("dma_bidRegForm", bidService.getPtnrBidMst(bidSearchRequest.getDma_search()));
            result.setData("dlt_bidItemList", bidService.getPtnrBidDtlList(bidSearchRequest.getDma_search()));
            result.setData("dlt_bidFileList", bidService.getBidRegFileList(bidSearchRequest.getDma_search().getBidMsgNo()));
            result.setData("dlt_bidVendFileList", bidService.getBidFileList(bidSearchRequest.getDma_search()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "협력사 입찰 정보를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getPtnrBizNo")
    @ResponseBody
    public Map<String, Object> getPtnrBizNo(@RequestBody BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
            result.setData("dma_partnerInfo", bidService.getPtnrBizNo(bidSearchRequest.getDma_search()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "협력사 사업자번호를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getPtnrBidMstList")
    @ResponseBody
    public Map<String,Object> getPtnrBidMstList(@RequestBody BidSearchRequest bidSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidSearchRequest.getDma_search().setPartnerId(user.getPartnerCd());
        bidSearchRequest.getDma_search().setPartnerClass(user.getLoginType());
        try {
            result.setData("dma_totalCnt", bidService.getPtnrBidMstCount(bidSearchRequest.getDma_search()));
            result.setData("dlt_ptnrBidMstList", bidService.getPtnrBidMstList(bidSearchRequest.getDma_search()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "협력사 입찰내역을 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getPtnrBidDtlList")
    @ResponseBody
    public Map<String,Object> getPtnrBidDtlList(@RequestBody BidSearchRequest bidSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidSearchRequest.getDma_dtlSearch().setPartnerId(user.getPartnerCd());
        bidSearchRequest.getDma_dtlSearch().setPartnerClass(user.getLoginType());
        try {
            result.setData("dlt_ptnrBidDtlList", bidService.getPtnrBidDtlList(bidSearchRequest.getDma_dtlSearch()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "협력사 입찰업체내역을 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getPtnrAuctionChartList")
    @ResponseBody
    public Map<String,Object> getPtnrAuctionChartList(@RequestBody BidSearchRequest bidSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidSearchRequest.getDma_dtlSearch().setPartnerId(user.getPartnerCd());
        bidSearchRequest.getDma_dtlSearch().setPartnerClass(user.getLoginType());
        try {
            result.setData("dlt_ptnrAuctionChartList", bidService.getPtnrAuctionChartList(bidSearchRequest.getDma_dtlSearch()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "협력사 옥션 차트 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }


    @PostMapping("/getBidPartnerList")
    @ResponseBody
    public Map<String,Object> getBidPartnerList(@RequestBody BidSearchRequest bidSearchRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_bidPartnerList", bidService.getBidPartnerList(bidSearchRequest.getDma_search()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰대상 거래처 정보를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }


    @PostMapping("/getBidMstListForExcel")
    @ResponseBody
    public Map<String, Object> getBidMstListForExcel(@RequestBody BidSearchRequest bidSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidSearchRequest.getDma_search().setEmpNo(user.getUsername());
        try {
            result.setData("dlt_excelBidMst", bidService.getBidMstListForExcel(bidSearchRequest.getDma_search()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "입찰 목록 엑셀 다운로드 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    @PostMapping("/getPtnrBidMstListForExcel")
    @ResponseBody
    public Map<String,Object> getPtnrBidMstListForExcel(@RequestBody BidSearchRequest bidSearchRequest, @AuthenticationPrincipal User user) {
        Result result = new Result();
        bidSearchRequest.getDma_search().setPartnerId(user.getPartnerCd());
        bidSearchRequest.getDma_search().setPartnerClass(user.getLoginType());
        try {
            result.setData("dlt_ptnrBidMstList", bidService.getPtnrBidMstListForExcel(bidSearchRequest.getDma_search()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "협력사 입찰내역 엑셀 다운로드 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }
}
