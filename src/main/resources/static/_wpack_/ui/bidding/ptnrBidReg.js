/*amd /ui/bidding/ptnrBidReg.xml 40665 75d1ebd17295ec4c0e2ce4a15602967cddaec2a0a065215f23420a2992b9c5b3 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'w2:MSA'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search',style:''},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'bidMsgNo',name:'입찰관리번호'}},{T:1,N:'w2:key',A:{dataType:'text',id:'partnerId',name:'거래처코드'}},{T:1,N:'w2:key',A:{dataType:'text',id:'partnerClass',name:'거래처분류'}},{T:1,N:'w2:key',A:{id:'signKeyPartner',name:'협력사 공인인증키',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_bidRegForm',style:''},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'bidMsgNo',name:'입찰관리번호'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidNo',name:'관련문서번호'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidKind',name:'입찰유형코드'}},{T:1,N:'w2:key',A:{id:'bidKindNm',name:'입찰유형',dataType:'text'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidWay',name:'입찰방식코드'}},{T:1,N:'w2:key',A:{id:'bidWayNm',name:'입찰방식',dataType:'text'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidSts',name:'입찰상태코드'}},{T:1,N:'w2:key',A:{id:'bidStsNm',name:'입찰상태',dataType:'text'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidAuctInfo',name:'낙찰통보코드'}},{T:1,N:'w2:key',A:{id:'bidAuctInfoNm',name:'낙찰통보',dataType:'text'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidIdNm',name:'경동(이름)'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidId',name:'경동(ID)'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidAddress',name:'주소'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidBizNo',name:'사업자번호'}},{T:1,N:'w2:key',A:{dataType:'text',id:'dlvCon',name:'납품조건코드'}},{T:1,N:'w2:key',A:{id:'dlvConNm',name:'납품조건',dataType:'text'}},{T:1,N:'w2:key',A:{dataType:'text',id:'dlvTerms',name:'인도조건코드'}},{T:1,N:'w2:key',A:{id:'dlvTermsNm',name:'인도조건',dataType:'text'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidDoc',name:'제출서류코드'}},{T:1,N:'w2:key',A:{id:'bidDocNm',name:'제출서류',dataType:'text'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidDay',name:'공고일'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidOpenDay',name:'개찰예정일'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidFromDay',name:'입찰기간(From)'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidToDay',name:'입찰기간(To)'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidTime',name:'마감시간'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidPerson',name:'입찰담당'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidPersonNm',name:'입찰담당자명'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidDept',name:'입찰부서'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidDeptNm',name:'입찰부서명'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidCurntPerson',name:'현재담당'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidCurntPersonNm',name:'현재담당자명'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidDeptTel',name:'전화'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidPersonHp',name:'HP'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidSubject',name:'입찰명'}},{T:1,N:'w2:key',A:{dataType:'text',id:'remark',name:'비고'}},{T:1,N:'w2:key',A:{id:'partnerId',name:'협력사코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'partnerClass',name:'협력사분류',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signKeyPartner',name:'협력사공인인증',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signPartnerNm',name:'협력사직원',dataType:'text'}},{T:1,N:'w2:key',A:{id:'rmk',name:'입찰포기사유',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_bidItemList',repeatNode:'map',saveRemovedData:'true',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'bidMsgNo',name:'입찰관리번호'}},{T:1,N:'w2:column',A:{dataType:'text',id:'psnr',name:'순번'}},{T:1,N:'w2:column',A:{dataType:'text',id:'bidPart',name:'품목'}},{T:1,N:'w2:column',A:{dataType:'text',id:'bidPartSpec',name:'품목내역'}},{T:1,N:'w2:column',A:{dataType:'text',id:'unit',name:'단위'}},{T:1,N:'w2:column',A:{dataType:'text',id:'qty',name:'예상수량'}},{T:1,N:'w2:column',A:{dataType:'text',id:'curr',name:'통화'}},{T:1,N:'w2:column',A:{dataType:'text',id:'dokar',name:'dokar'}},{T:1,N:'w2:column',A:{dataType:'text',id:'fileNm',name:'PDF'}},{T:1,N:'w2:column',A:{dataType:'text',id:'draw',name:'도면'}},{T:1,N:'w2:column',A:{dataType:'text',id:'bidPrice',name:'입찰금액'}},{T:1,N:'w2:column',A:{dataType:'text',id:'rmk',name:'비고'}},{T:1,N:'w2:column',A:{id:'partnerId',name:'협력사코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerClass',name:'협력사분류',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_bidFileList',repeatNode:'map',saveRemovedData:'true',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'clsfct1',name:'clsfct1'}},{T:1,N:'w2:column',A:{dataType:'text',id:'clsfct2',name:'clsfct2'}},{T:1,N:'w2:column',A:{dataType:'text',id:'clsfct3',name:'clsfct3'}},{T:1,N:'w2:column',A:{dataType:'text',id:'classType',name:'classType'}},{T:1,N:'w2:column',A:{dataType:'text',id:'fname',name:'파일명'}},{T:1,N:'w2:column',A:{dataType:'text',id:'createDate',name:'생성일자'}},{T:1,N:'w2:column',A:{dataType:'text',id:'psnr',name:'일련번호'}},{T:1,N:'w2:column',A:{dataType:'text',id:'floc',name:'파일위치'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_bidVendFileList',repeatNode:'map',saveRemovedData:'true',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'clsFct1',name:'name1'}},{T:1,N:'w2:column',A:{dataType:'text',id:'clsFct2',name:'name2'}},{T:1,N:'w2:column',A:{dataType:'text',id:'clsFct3',name:'name3'}},{T:1,N:'w2:column',A:{dataType:'text',id:'cls',name:'name4'}},{T:1,N:'w2:column',A:{dataType:'text',id:'fName',name:'파일명'}},{T:1,N:'w2:column',A:{dataType:'text',id:'createDate',name:'생성일자'}},{T:1,N:'w2:column',A:{dataType:'text',id:'psnr',name:'name7'}},{T:1,N:'w2:column',A:{dataType:'text',id:'fLoc',name:'name8'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_partnerInfo'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'partnerBizNo',name:'협력사 사업자번호',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getPtnrBidInfo',ref:'data:json,dma_search',target:'data:json,["dma_bidRegForm","dlt_bidItemList","dlt_bidFileList","dlt_bidVendFileList"]',action:'/api/bidding/getPtnrBidInfo',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submitdone':'scwin.sbm_getPtnrBidInfo_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getPtnrBizNo',ref:'data:json,dma_search',target:'data:json,dma_partnerInfo',action:'/api/bidding/getPtnrBizNo',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submitdone':'scwin.sbm_getPtnrBizNo_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveBidVendForCert',ref:'data:json,dma_bidRegForm',target:'',action:'/api/bidding/saveBidVendForCert',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveBidVendForCert_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveBidVendDtl',ref:'data:json,dlt_bidItemList',target:'',action:'/api/bidding/saveBidVendDtl',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveBidVendDtl_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveBidVendForDecline',ref:'data:json,dma_bidRegForm',target:'',action:'/api/bidding/saveBidVendForDecline',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveBidVendForDecline_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{lazy:'false',type:'text/javascript'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.authenticationResolve = null;

/**
 * 초기 스크립트 수행 함수 정의
 */
scwin.onpageload = function () {
  // 다른 화면에서 입찰등록관리 조회 시
  var param = $p.getParameter("paramData");
  if (param.bidInfo) {
    dma_search.setJSON(param.bidInfo);
    com.sbm.execute($p, sbm_getPtnrBidInfo);
  }

  // 페이지로드시 파일업로드 옵션 셋팅
  scwin.setFileUploadOptions();
};
scwin.sbm_getPtnrBidInfo_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    // 첨부파일 목록 추가
    udc_fileMultiUpload.setFileList(dlt_bidVendFileList.getAllJSON());
  }
};

/**
 * 파일 업로드 옵션을 동적으로 설정하는 함수
 */
scwin.setFileUploadOptions = function () {
  var options = {
    maxFileCount: 10,
    maxFileSize: 536870912,
    totalFileSize: 2009715200,
    subDir: "BIDVENDER",
    filter: "gif, jpg, bmp, png, zip, txt, ppt, pptx, xls, xlsx, doc, docx, xml, csv, pdf",
    dataKey: dma_bidRegForm.get("bidMsgNo"),
    clsfct2: 'VD',
    clsfct3: dma_bidRegForm.get("partnerId"),
    classType: "BB"
  };

  // UDC에 옵션 설정
  udc_fileMultiUpload.setFileUpload(options);
};

/**
 * 공인인증 버튼 onclick
 */
scwin.btn_cert_onclick = function (e) {
  com.win.confirm($p, "공인인증(응찰) 하시겠습니까?", function (res) {
    if (res.clickValue) {
      let valInfo1 = [{
        id: "bidMsgNo",
        mandatory: true
      }, {
        id: "bidSts",
        mandatory: true,
        valFunc: function (value) {
          if (!["B"].includes(value)) {
            return "입찰상태가 입찰진행중일때만 공인인증 가능합니다.";
          }
        }
      }];
      if (!com.data.validateGroup($p, grp_form1, valInfo1)) {
        return;
      }
      if (com.util.isEmpty($p, dma_bidRegForm.get("signPartnerNm"))) {
        com.win.alert($p, "협력사직원은 필수 입력사항입니다.");
        return;
      }
      if (!validateBidDay()) {
        return;
      }
      if (!validateSignKeyPartner()) {
        // 기존 공인인증이 없으면 사업자번호 조회 후 공인인증 처리
        com.sbm.execute($p, sbm_getPtnrBizNo);
      } else {
        // 기존 공인인증이 있으면 응찰 저장 로직
        scwin.saveBidVendDtl();
      }
    }
  });
};

/**
 * 저장된 공인인증 없을 시 공인인증 등록을 위한 사업자 번호 조회
 */
scwin.sbm_getPtnrBizNo_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    let partnerBizNo = dma_partnerInfo.get("partnerBizNo");
    if (!com.util.isEmpty($p, partnerBizNo)) {
      // 공인인증 처리
      scwin.authentication().then(async function (res) {
        console.log("첫 번째 시도 res===== ", res);
        if (!res || !res.signerDN) {
          // 두 번째 시도
          return scwin.authentication();
        }
        return res;
      }).then(function (res) {
        if (!res || !res.signerDN) {
          com.win.alert($p, "공인인증에 실패했습니다.");
          return;
        }
        dma_bidRegForm.set("signKeyPartner", res.signerDN);
        com.sbm.execute($p, sbm_saveBidVendForCert);
      }).catch(function (error) {
        console.error("인증 처리 중 오류 발생:", error);
        com.win.alert($p, "인증 처리 중 오류가 발생했습니다.");
      });
    } else {
      com.win.alert($p, "등록된 사업자 번호가 없습니다.");
    }
  }
};

/**
 * 공인인증
 */
scwin.authentication = function (param) {
  return new Promise(function (resolve) {
    scwin.authenticationResolve = resolve;
    let popup = window.open('', 'popupChk', 'width=500, height=700, top=100, left=100, fullscreen=no, menubar=no, status=no, toolbar=no, titlebar=yes, location=no, scrollbar=no');
    try {
      popup.focus();
      let form = document.createElement('form');
      form.method = 'post';
      form.action = "https://auth2.kdiwin.com/MagicLine4Web/MagicLine4Web/Certification.jsp";
      form.target = 'popupChk';
      let inputs = [{
        name: 'vendorCD',
        value: dma_partnerInfo.get("partnerBizNo")
      },
      // 회사코드 필수 (이게 없으면 폐기라고 나옴)
      {
        name: 'CONTENT_NO',
        value: dma_bidRegForm.get("bidMsgNo")
      },
      // 입찰관리번호
      {
        name: 'CONTENT_TYPE',
        value: ""
      },
      //
      {
        name: 'actionURL',
        value: `${location.origin}/chk_sdr_success`
      } // TODO: 운영서버 주소로 변경해야함
      ];
      inputs.forEach(item => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = item.name;
        input.value = item.value;
        form.appendChild(input);
      });

      // 로깅
      console.log('=== Form HTML ===');
      console.log(form.outerHTML);
      document.body.appendChild(form);
      form.submit();
      form.parentElement.removeChild(form);
      window.removeEventListener('message', scwin.authenticationCallback);
      window.addEventListener('message', scwin.authenticationCallback);
    } catch (e) {
      popup.close();
      com.win.alert($p, "팝업이 차단되었습니다.차단을 해제하고 다시 시도하시거나,직접 열기 버튼을 클릭하여 진행해 주세요." + e.message);
      resolve(null);
    }
  });
};
scwin.authenticationCallback = function (res) {
  console.log("just res ====", res);
  scwin.authenticationResolve(res.data);
};
scwin.sbm_saveBidVendForCert_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    // 첨부파일 업로드
    let fileModifiedCount = udc_fileMultiUpload.getUpdatedFile().length;
    if (fileModifiedCount > 0) {
      udc_fileMultiUpload.startFileUpload();
    }
    scwin.saveBidVendDtl();
  }
};

/**
 * 입찰 상세(응찰가) 저장
 */
scwin.saveBidVendDtl = function () {
  for (let i = 0; i < dlt_bidItemList.getRowCount(); i++) {
    dlt_bidItemList.setCellData(i, "partnerId", dma_bidRegForm.get("partnerId"));
    dlt_bidItemList.setCellData(i, "partnerClass", dma_bidRegForm.get("partnerClass"));
  }
  com.sbm.execute($p, sbm_saveBidVendDtl);
};
scwin.sbm_saveBidVendDtl_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "공인인증(응찰) 되었습니다.");
    com.sbm.execute($p, sbm_getPtnrBidInfo);
  }
};

/**
 * 입찰포기 버튼 onclick
 */
scwin.btn_declineBid_onclick = function (e) {
  let value = '';
  let data = {
    data: value,
    callbackFn: "scwin.getBidDeclineReasonCallback"
  };
  let options = {
    "id": "bidDeclineReasonPopup",
    'popupName': "입찰포기사유",
    'width': 520,
    'height': 440
  };
  com.win.openPopup($p, "/ui/bidding/popup/bidDeclineReasonPopup.xml", options, data);
};
scwin.getBidDeclineReasonCallback = function (returnValue) {
  // 입찰 포기 로직 구현 (returnValue에 사유)
  console.log(returnValue);
  dma_bidRegForm.set("rmk", returnValue);
  let valInfo1 = [{
    id: "bidMsgNo",
    mandatory: true
  }, {
    id: "bidSts",
    mandatory: true,
    valFunc: function (value) {
      if (!["B"].includes(value)) {
        return "입찰상태가 입찰진행중일때만 저장 가능합니다.";
      }
    }
  }];
  if (!com.data.validateGroup($p, grp_form1, valInfo1)) {
    return;
  }
  if (!validateBidDay()) {
    return;
  }
  com.sbm.execute($p, sbm_saveBidVendForDecline);
};
scwin.sbm_saveBidVendForDecline_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "입찰포기 처리되었습니다.");
    com.sbm.execute($p, sbm_getPtnrBidInfo);
  }
};

/**
 * 입찰대상 도면 버튼 클릭 이벤트(2025.07.08 제거 요청)
 */
// scwin.grd_bidItem_oncellclick = function (row, col, colId) {
// 	if (colId === "draw") {
// 		let rowObj = this.getRowJSON(row);
// 		let fileNm = rowObj.fileNm;

// 		if (rowObj.fileNm) {
// 			let downloadUrl = 'http://srm.kdiwin.com/sap_pdf/' + fileNm;
// 			if (rowObj.dokar == 'S10') {
// 				downloadUrl = 'http://srm.kdiwin.com/sap_pdf/HEX/' + fileNm;
// 			}
// 			// 새 창에서 다운로드
// 			window.open(downloadUrl, '_blank');
// 		} else {
// 			com.win.alert("파일 정보가 올바르지 않습니다.");
// 		}

// 		// 파일 다운로드 추가

// 		// query USP_GET_ITEMDESC ::List4.BID_PART, ::Form1.BID_ID DBID = 0;
// 		// List4.DOKAR = DOKAR;
// 		// List4.FILENM = FILENM;

// 		// MsgBox STAY, '파일을 여는 중입니다';
// 		// LV_DOWN_URL = 'http://srm.kdiwin.com/sap_pdf/' || List4.FILENM;

// 		// if(List4.DOKAR = 'S10')
// 		// {
// 		// 	LV_DOWN_URL = 'http://srm.kdiwin.com/sap_pdf/HEX/' || List4.FILENM;
// 		// 	LocalPath = FileFolder();
// 		// 	Download LV_DOWN_URL, LocalPath || '/' || List4.FILENM;
// 		// }else
// 		// {
// 		// 	ShellOpen LV_DOWN_URL Wait;
// 		// }

// 		// MsgBox CLOSE;

// 		// if (List4.DOKAR = 'S10') {
// 		// 	MsgBox OK, '[' || _DOWNLOADPATH_ || '] 경로에 다운로드 되었습니다';
// 		// }
// 	}

// };

scwin.grd_bidFile_oncelldblclick = function (row, col, colId) {
  let rowObj = this.getRowJSON(row);
  if (rowObj.floc && rowObj.fname) {
    let downloadUrl = gcm.CONTEXT_PATH + "/api/file/download" + "?filePath=" + encodeURIComponent(rowObj.floc) + "&fileName=" + encodeURIComponent(rowObj.fname);
    // 새 창에서 다운로드
    window.open(downloadUrl, '_blank');
  } else {
    com.win.alert($p, "파일 정보가 올바르지 않습니다.");
  }
};

/**
 * 입찰기간 유효성 검사
 */
function validateBidDay() {
  let bidFromDay = dma_bidRegForm.get("bidFromDay");
  let bidToDay = dma_bidRegForm.get("bidToDay");
  let bidTime = dma_bidRegForm.get("bidTime").replace(":", "");
  let today = $p.getCurrentServerDate('yyyyMMdd');
  let currentTime = $p.getCurrentServerDate('HHmmss');
  if (bidFromDay > today) {
    com.win.alert($p, "입찰시작일이 아닙니다.");
    return false;
  }
  if (bidToDay < today || bidToDay == today && bidTime < currentTime) {
    com.win.alert($p, "입찰이 마감되었습니다.");
    return false;
  }
  return true;
}

/**
 * 협력사 공인인증 키 유효성 검사
 */
function validateSignKeyPartner() {
  let signKeyPartner = dma_bidRegForm.get("signKeyPartner");
  if (com.util.isEmpty($p, signKeyPartner)) {
    return false;
  }
  return true;
}
}}}]},{T:1,N:'w2:require',A:{as:'udc_fromToCalendar',type:'page',variableClone:'true',src:'/cm/udc/fromToCalendar.xml'}},{T:1,N:'w2:require',A:{as:'udc_fileMultiUploadBasic',type:'page',variableClone:'true',src:'/cm/udc/fileMultiUploadBasic.xml'}},{T:1,N:'w2:require',A:{as:'udc_fileMultiUpload1',type:'page',variableClone:'true',src:'/cm/udc/fileMultiUpload.xml'}},{T:1,N:'w2:require',A:{as:'udc_fileMultiUploadBasic4',type:'page',variableClone:'true',src:'/cm/udc/fileMultiUploadBasic4.xml'}}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{id:'',class:'sub_contents flex_gvw'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'table-head'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'right'},E:[{T:1,N:'xf:trigger',A:{style:'',id:'btn_cert',type:'button',class:'btn_cm ico-auth','ev:onclick':'scwin.btn_cert_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'공인인증'}]}]},{T:1,N:'xf:trigger',A:{style:'',id:'btn_declineBid',type:'button',class:'btn_cm ico-giveup','ev:onclick':'scwin.btn_declineBid_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'입찰포기'}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'grp_form1',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'관리 번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidMsgNo',class:'',ref:'data:dma_bidRegForm.bidMsgNo',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'관련문서번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidNo',class:'',ref:'data:dma_bidRegForm.bidNo',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'경동'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'ipt_bidIdNm',style:'width:60%;margin-right:10px;',ref:'data:dma_bidRegForm.bidIdNm',readOnly:'true'}},{T:1,N:'xf:input',A:{class:'',id:'ipt_bidId',style:'width:35%;',ref:'data:dma_bidRegForm.bidId',readOnly:'true'}}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'입찰유형'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'ipt_bidKind',style:'width:100%;',ref:'data:dma_bidRegForm.bidKindNm',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'입찰방식'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidWay',class:'',ref:'data:dma_bidRegForm.bidWayNm',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'사업자번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'ipt_bidBizNo',style:'width:100%;',ref:'data:dma_bidRegForm.bidBizNo',readOnly:'true'}}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'입찰상태'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'ipt_bidSts',style:'width:100%;',ref:'data:dma_bidRegForm.bidStsNm',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'낙찰통보'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidAuctInfo',class:'',ref:'data:dma_bidRegForm.bidAuctInfoNm',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'주소'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidAddress',class:'',ref:'data:dma_bidRegForm.bidAddress',readOnly:'true'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'납품조건'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_dlvCon',class:'',ref:'data:dma_bidRegForm.dlvConNm',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'인도조건'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_dlvTerms',class:'',ref:'data:dma_bidRegForm.dlvTermsNm',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'제출서류'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidDoc',class:'',ref:'data:dma_bidRegForm.bidDocNm',readOnly:'true'}}]},{T:1,N:'xf:group',A:{style:'',class:'',tagname:'td'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'2'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'공고일'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'w2:inputCalendar',A:{style:'width:130px;',id:'ipt_bidDay',calendarValueType:'yearMonthDate',ref:'data:dma_bidRegForm.bidDay',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'개찰예정일'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'w2:inputCalendar',A:{calendarValueType:'yearMonthDate',id:'ipt_bidOpenDay',style:'width:130px;',ref:'data:dma_bidRegForm.bidOpenDay',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'입찰기간'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'w2:udc_fromToCalendar',A:{id:'',refDataMap:'dma_bidRegForm',refEdDt:'bidToDay',refStDt:'bidFromDay',style:'',refReadOnly:'true'}}]},{T:1,N:'xf:group',A:{style:'',class:'',tagname:'th'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'w2:textbox',A:{id:'',label:'마감시간',style:'',tagname:'span'}}]},{T:1,N:'xf:group',A:{tagname:'td',class:''},E:[{T:1,N:'w2:attributes'},{T:1,N:'xf:input',A:{class:'',id:'ipt_bidTime',placeholder:'00:00:00',style:'width:100%;',ref:'data:dma_bidRegForm.bidTime',readOnly:'true'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'입찰담당'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidCurntPersonNm',class:'',ref:'data:dma_bidRegForm.bidCurntPersonNm',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'전화'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidDeptTel',class:'',ref:'data:dma_bidRegForm.bidDeptTel',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'HP'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'ipt_bidPersonHp',style:'width:100%;',ref:'data:dma_bidRegForm.bidPersonHp',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''}},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{id:'',label:'입찰명',style:'',tagname:'span'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'7'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'ipt_bidSubject',style:'width:100%;',ref:'data:dma_bidRegForm.bidSubject',readOnly:'true'}}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'비고'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'7'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:textarea',A:{id:'ipt_remark',style:'width:100%;height:70px;',ref:'data:dma_bidRegForm.remark',readOnly:'true',disabled:'true'}}]}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{id:'',label:'협력사직원',style:'',tagname:'span'}},{T:1,N:'w2:textbox',A:{class:'required',id:'',label:'*',style:'',tagname:'span'}}]},{T:1,N:'xf:group',A:{class:'',style:'width:200px;',tagname:'td'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'7'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'ipt_signPartnerNm',style:'width:200px;',ref:'data:dma_bidRegForm.signPartnerNm'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'table-head',id:''},E:[{T:1,N:'w2:textbox',A:{class:'title1',id:'',label:'입찰단가등록',style:'margin-bottom:0;'}}]},{T:1,N:'xf:group',A:{class:'type-small',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{adaptive:'',autoFit:'allColumn',captionTitle:'',checkReadOnlyOnCut:'',class:'wq_gvw',dataList:'data:dlt_bidItemList','ev:oncellclick':'scwin.grd_bidMst_oncellclick',filterFocusMode:'',fixedRightColumn:'0',fixedRow:'0',focusMode:'none',id:'grd_ptnrBidItem',keepDefaultColumnWidth:'true',rowNumVisible:'false',rowStatusHeaderValue:'상태',rowStatusVisible:'false',rowStatusWidth:'',scrollByColumn:'false',scrollByColumnAdaptive:'false',style:'min-height:100px;margin-bottom:40px;',tooltipDisplay:'true',useCtrlKey:'false',useCtrlOnMultisort:'true',visibleRowNum:'3',oddEvenColorDisplay:'false',readOnly:'true',copyType:'native'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{hidden:'true',width:'70',inputType:'text',style:'',id:'column12',value:'입찰관리번호',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column11',value:'순번',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column10',value:'품목',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column9',value:'품목내역',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column8',value:'단위',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column7',value:'예상수량',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column6',value:'통화',displayMode:'label'}},{T:1,N:'w2:column',A:{hidden:'true',width:'70',inputType:'text',style:'',id:'column5',value:'dokar',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column4',value:'PDF',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column3',value:'도면',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column17',value:'입찰금액',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column1',value:'비고',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'bidMsgNo',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'psnr',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'bidPart',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'bidPartSpec',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'unit',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'qty',value:'',displayMode:'label',dataType:'float',displayFormat:'#,###.0000'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'curr',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'dokar',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'fileNm',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'button',style:'',id:'draw',value:'열기',displayMode:'label',readOnly:'false'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'bidPrice',value:'',displayMode:'label',class:'txt-orange',readOnly:'false',dataType:'number',displayFormat:'#,###',embeddedInput:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'rmk',value:'',displayMode:'label'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:40px;',id:'',class:'wrap-type1'},E:[{T:1,N:'xf:group',A:{id:'',class:'type-small'},E:[{T:1,N:'xf:group',A:{id:'',class:'title'},E:[{T:1,N:'xf:group',A:{id:'',class:'tit'},E:[{T:1,N:'w2:textbox',A:{style:'',id:'',label:'입찰참고파일',class:'title1'}}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'right'}}]},{T:1,N:'w2:gridView',A:{captionTitle:'',scrollByColumnAdaptive:'false',rowNumVisible:'false',rowStatusWidth:'',useCtrlOnMultisort:'true',checkReadOnlyOnCut:'',keepDefaultColumnWidth:'true',scrollByColumn:'false',rowStatusHeaderValue:'상태',fixedRow:'0',adaptive:'',rowStatusVisible:'false',tooltipDisplay:'true',dataList:'data:dlt_bidFileList',filterFocusMode:'',style:'min-height:50px;',autoFit:'allColumn',id:'grd_bidFile',visibleRowNum:'5',useCtrlKey:'false',class:'wq_gvw',fixedRightColumn:'0',oddEvenColorDisplay:'false',focusMode:'none',readOnly:'true',copyType:'native','ev:oncelldblclick':'scwin.grd_bidFile_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption3',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header3'},E:[{T:1,N:'w2:row',A:{style:'',id:'row5'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column41',value:'clsfct1',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column40',value:'clsfct2',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column39',value:'clsfct3',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column38',value:'classType',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column37',value:'파일명',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column36',value:'생성일자',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column35',value:'일련번호',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column34',value:'파일위치',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column33',value:'생성시간',displayMode:'label',hidden:'true'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody3'},E:[{T:1,N:'w2:row',A:{style:'',id:'row6'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'clsfct1',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'clsfct2',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'clsfct3',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'classType',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:';cursor:pointer;',id:'fname',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'createDate',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'psnr',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'floc',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'createTime',value:'',displayMode:'label'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'type-small'},E:[{T:1,N:'w2:udc_fileMultiUploadBasic4',A:{filter:'gif, jpg, bmp, png, zip, txt, ppt, pptx, xls, xlsx, doc, docx, xml, csv, pdf',maxFileCount:'10',style:'',totalFileSize:'2009715200',maxFileSize:'536870912',fileGrpSeq:'',id:'udc_fileMultiUpload'}}]}]}]}]}]}]})