/*amd /ui/bidding/bidReg.xml 62616 e582a6bb6fead9bdaa7a9e40a81d9301190f6e7bcd9281640c928a28d4d99f0f */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'w2:MSA'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_bidRegForm',style:''},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'bidMsgNo',name:'입찰관리번호'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidNo',name:'관련문서번호'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidKind',name:'입찰유형'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidWay',name:'입찰방식'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidSts',name:'입찰상태'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidAuctInfo',name:'낙찰통보'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidIdNm',name:'경동(이름)'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidId',name:'경동(ID)'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidAddress',name:'주소'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidBizNo',name:'사업자번호'}},{T:1,N:'w2:key',A:{dataType:'text',id:'dlvCon',name:'납품조건'}},{T:1,N:'w2:key',A:{dataType:'text',id:'dlvTerms',name:'인도조건'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidDoc',name:'제출서류'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidDay',name:'공고일'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidOpenDay',name:'개찰예정일'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidFromDay',name:'입찰기간(From)'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidToDay',name:'입찰기간(To)'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidTime',name:'마감시간',defaultValue:'000000'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidPerson',name:'입찰담당'}},{T:1,N:'w2:key',A:{id:'bidPersonNm',name:'입찰담당자명',dataType:'text'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidDept',name:'입찰부서'}},{T:1,N:'w2:key',A:{id:'bidDeptNm',name:'입찰부서명',dataType:'text'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidCurntPerson',name:'현재담당'}},{T:1,N:'w2:key',A:{id:'bidCurntPersonNm',name:'현재담당자명',dataType:'text'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidDeptTel',name:'전화'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidPersonHp',name:'HP'}},{T:1,N:'w2:key',A:{dataType:'text',id:'bidSubject',name:'입찰명'}},{T:1,N:'w2:key',A:{dataType:'text',id:'remark',name:'비고'}},{T:1,N:'w2:key',A:{id:'signkeyKd',name:'공인인증키',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signKdDate',name:'공인인증일자',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_bidItemList',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'bidMsgNo',name:'입찰관리번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'psnr',name:'순번',dataType:'text'}},{T:1,N:'w2:column',A:{id:'bidPart',name:'품목',dataType:'text'}},{T:1,N:'w2:column',A:{id:'bidPartSpec',name:'품목내역',dataType:'text'}},{T:1,N:'w2:column',A:{id:'unit',name:'단위',dataType:'text'}},{T:1,N:'w2:column',A:{id:'qty',name:'예상수량',dataType:'text'}},{T:1,N:'w2:column',A:{id:'curr',name:'통화',dataType:'text'}},{T:1,N:'w2:column',A:{id:'basicPrice',name:'기준단가',dataType:'text'}},{T:1,N:'w2:column',A:{id:'dokar',name:'dokar',dataType:'text'}},{T:1,N:'w2:column',A:{id:'fileNm',name:'PDF',dataType:'text'}},{T:1,N:'w2:column',A:{id:'draw',name:'도면',dataType:'text'}},{T:1,N:'w2:column',A:{id:'rmk',name:'비고',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_bidItemDesc'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'bidPart',name:'품목',dataType:'text'}},{T:1,N:'w2:key',A:{id:'bidPartSpec',name:'품목내역',dataType:'text'}},{T:1,N:'w2:key',A:{id:'basicPrice',name:'기준단가',dataType:'text'}},{T:1,N:'w2:key',A:{id:'dokar',name:'dokar',dataType:'text'}},{T:1,N:'w2:key',A:{id:'fileNm',name:'파일명',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_bidPartnerList',repeatNode:'map',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'partnerId',name:'거래처코드'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerNm',name:'거래처명'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_refEmpList',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'id',name:'사번',dataType:'text'}},{T:1,N:'w2:column',A:{id:'name',name:'성명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deptCd',name:'부서코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deptNm',name:'부서명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'delYn',name:'삭제여부',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_bidFileList',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'clsfct1',name:'name1',dataType:'text'}},{T:1,N:'w2:column',A:{id:'clsfct2',name:'name2',dataType:'text'}},{T:1,N:'w2:column',A:{id:'clsfct3',name:'name3',dataType:'text'}},{T:1,N:'w2:column',A:{id:'classType',name:'name4',dataType:'text'}},{T:1,N:'w2:column',A:{id:'fname',name:'파일명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'createDate',name:'생성일자',dataType:'text'}},{T:1,N:'w2:column',A:{id:'psnr',name:'name7',dataType:'text'}},{T:1,N:'w2:column',A:{id:'floc',name:'name8',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getBidInfo',ref:'data:json,dma_bidRegForm',target:'data:json,["dma_bidRegForm","dlt_bidItemList","dlt_bidPartnerList","dlt_refEmpList","dlt_bidFileList"]',action:'/api/bidding/getBidInfo',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submitdone':'scwin.sbm_getBidInfo_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getNextBidMsgNo',ref:'',target:'data:json,dma_bidRegForm',action:'/api/bidding/getNextBidMsgNo',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submitdone':'scwin.sbm_getNextBidMsgNo_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveBidDeleteOrCancel',ref:'data:json,dma_bidRegForm',target:'',action:'/api/bidding/saveBidDeleteOrCancel',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveBidDeleteOrCancel_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveCertBidMst',ref:'data:json,dma_bidRegForm',target:'',action:'/api/bidding/saveCertBidMst',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveCertBidMst_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveBidCurntPersonAndDates',ref:'data:json,dma_bidRegForm',target:'',action:'/api/bidding/saveBidCurntPersonAndDates',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveBidCurntPersonAndDates_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveReBid',ref:'data:json,dma_bidRegForm',target:'',action:'/api/bidding/saveReBid',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveReBid_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getBidItemDesc',ref:'data:json,["dma_bidRegForm","dma_bidItemDesc"]',target:'data:json,dma_bidItemDesc',action:'/api/bidding/getBidItemDesc',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submitdone':'scwin.sbm_getBidItemDesc_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getBidItemDtlList',ref:'data:json,dma_bidRegForm',target:'data:json,dlt_bidItemList',action:'/api/bidding/getBidItemDtlList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submitdone':'','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveRefEmpList',ref:'data:json,["dma_bidRegForm",{"action":"modified","id":"dlt_refEmpList"}]',target:'',action:'/api/bidding/saveRefEmpList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveBidPartnerList',ref:'data:json,["dma_bidRegForm",{"action":"modified","id":"dlt_bidPartnerList"}]',target:'',action:'/api/bidding/saveBidPartnerList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveBidReg',ref:'data:json,["dma_bidRegForm",{"action":"modified","id":"dlt_bidItemList"}]',target:'',action:'/api/bidding/saveBidReg',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveBidReg_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{lazy:'false',type:'text/javascript'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){let isNewDoc = false;
scwin.authenticationResolve = null;

/**
 * 초기 스크립트 수행 함수 정의
 */
scwin.onpageload = function () {
  let codeOptions = [{
    "code": "BBKIND",
    "compID": "sbx_bidKind"
  }, {
    "code": "BBBWAY",
    "compID": "sbx_bidWay"
  }, {
    "code": "BBSTSS",
    "compID": "sbx_bidSts"
  }, {
    "code": "BBAUCT",
    "compID": "sbx_bidAuctInfo"
  }, {
    "code": "BBDLVC",
    "compID": "sbx_dlvCon"
  }, {
    "code": "BBTERM",
    "compID": "sbx_dlvTerms"
  }, {
    "code": "BBBDOC",
    "compID": "sbx_bidDoc"
  }];
  com.data.setElecContCommonCode($p, codeOptions);

  // 다른 화면에서 입찰등록관리 조회 시
  var param = $p.getParameter("paramData");
  if (param.bidMsgNo) {
    dma_bidRegForm.set("bidMsgNo", param.bidMsgNo);
    com.sbm.execute($p, sbm_getBidInfo);
    isNewDoc = false;
  }

  // 페이지로드시 파일업로드 옵션 셋팅
  scwin.setFileUploadOptions();
};
scwin.sbm_getBidInfo_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    // 첨부파일 목록 추가
    udc_fileMultiUpload.setFileList(dlt_bidFileList.getAllJSON());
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
    subDir: "BID",
    filter: "gif, jpg, bmp, png, zip, txt, ppt, pptx, xls, xlsx, doc, docx, xml, csv, pdf",
    dataKey: dma_bidRegForm.get("bidMsgNo"),
    clsfct2: 'KD',
    classType: "BB"
  };

  // UDC에 옵션 설정
  udc_fileMultiUpload.setFileUpload(options);
};

/**
 * 경동 onclick
 */
scwin.btn_bidIdPop_onclick = function (e) {
  let rowJSON = {};
  let data = {
    data: rowJSON,
    callbackFn: "scwin.searchContInfoCallback"
  };
  let options = {
    id: "ContInfoPopup",
    popupName: "계약사(갑) 정보",
    modal: true,
    width: 680,
    height: 430
  };
  com.win.openPopup($p, "/ui/contPop/contInfoPopup.xml", options, data);
};
scwin.ipt_bidIdNm_onclick = function (e) {
  scwin.btn_bidIdPop_onclick();
};

/**
 * 경동 팝업 callback
 */
scwin.searchContInfoCallback = function (returnValue) {
  let selectedContInfo = returnValue;
  ipt_bidIdNm.setValue(selectedContInfo.companyNm);
  ipt_bidId.setValue(selectedContInfo.companyId);
  ipt_bidBizNo.setValue(selectedContInfo.companyBizNo);
  ipt_bidAddress.setValue(selectedContInfo.companyAddr);
};

/**
 * 현재 담당자 onclick
 */
scwin.btn_curntPersonPop_onclick = function (e) {
  let rowJSON = {};
  let data = {
    data: rowJSON,
    callbackFn: "scwin.searchEmpInfoCallback"
  };
  let options = {
    id: "EmpInfoPopup",
    popupName: "사원 정보",
    modal: true,
    width: 680,
    height: 430
  };
  com.win.openPopup($p, "/ui/contPop/empInfoPopup.xml", options, data);
};
scwin.ipt_bidCurntPersonNm_onclick = function (e) {
  scwin.btn_curntPersonPop_onclick();
};

/**
 * 현재 담당자 팝업 callback
 */
scwin.searchEmpInfoCallback = function (returnValue) {
  let selectedEmpInfo = returnValue;
  dma_bidRegForm.set("bidDept", selectedEmpInfo.deptCd);
  ipt_bidDeptNm.setValue(selectedEmpInfo.deptNm);
  dma_bidRegForm.set("bidCurntPerson", selectedEmpInfo.id);
  ipt_bidCurntPersonNm.setValue(selectedEmpInfo.name);
};

/**
 * 새문서 버튼 onclick
 */
scwin.btn_newDoc_onclick = function (e) {
  com.sbm.execute($p, sbm_getNextBidMsgNo);
};
scwin.sbm_getNextBidMsgNo_submitdone = function (e) {
  dma_bidRegForm.setEmptyValue();
  dma_bidRegForm.set("bidMsgNo", e.responseJSON.dma_bidRegForm.bidMsgNo);
  dma_bidRegForm.set("bidSts", 'A');
  dma_bidRegForm.set("bidDay", $p.getCurrentServerDate('yyyyMMdd'));
  dma_bidRegForm.set("bidOpenDay", $p.getCurrentServerDate('yyyyMMdd'));
  dma_bidRegForm.set("bidFromDay", $p.getCurrentServerDate('yyyyMMdd'));
  dma_bidRegForm.set("bidToDay", $p.getCurrentServerDate('yyyyMMdd'));
  dma_bidRegForm.set("bidPerson", gcm.user.memberId);
  dma_bidRegForm.set("bidPersonNm", gcm.user.memberNm);
  dma_bidRegForm.set("bidCurntPerson", gcm.user.memberId);
  dma_bidRegForm.set("bidCurntPersonNm", gcm.user.memberNm);
  dma_bidRegForm.set("bidDept", gcm.user.deptCd);
  dma_bidRegForm.set("bidDeptNm", gcm.user.deptNm);
  dlt_bidFileList.removeAll();
  dlt_bidPartnerList.removeAll();
  dlt_refEmpList.removeAll();
  dlt_bidFileList.removeAll();
  // 첨부파일 초기화 및 option셋팅
  udc_fileMultiUpload.setFileList(dlt_bidFileList.getAllJSON());
  scwin.setFileUploadOptions();
  isNewDoc = true;
};

/**
 * 삭제/취소 버튼 onclick
 */
scwin.btn_delete_onclick = function (e) {
  com.win.confirm($p, "삭제/취소하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc()) {
        return;
      }
      let valInfo1 = [{
        id: "bidMsgNo",
        mandatory: true
      }, {
        id: "bidSts",
        mandatory: true,
        valFunc: function (value) {
          if (!["A", "B", "E"].includes(value)) {
            return "입찰상태가 작성중/(재)입찰진행중에만 삭제/취소 가능합니다.";
          }
        }
      }];
      if (!com.data.validateGroup($p, grp_form1, valInfo1)) {
        return;
      }
      com.sbm.execute($p, sbm_saveBidDeleteOrCancel);
    }
  });
};
scwin.sbm_saveBidDeleteOrCancel_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "삭제/취소 처리되었습니다.");
    com.sbm.execute($p, sbm_getBidInfo);
  }
};

/**
 * 공인인증등록 버튼 onclick
 */
scwin.btn_cert_onclick = function (e) {
  com.win.confirm($p, "공인인증 하시겠습니까? (사업자공인인증 필수사용)", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc()) {
        return;
      }
      let valInfo1 = [{
        id: "bidMsgNo",
        mandatory: true
      }, {
        id: "bidSts",
        mandatory: true,
        valFunc: function (value) {
          if (!["A", "E"].includes(value)) {
            return "입찰상태가 작성중/재입찰일때만 공인인증 가능합니다.";
          }
        }
      }];
      if (!com.data.validateGroup($p, grp_form1, valInfo1)) {
        return;
      }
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

        // 성공 시 처리
        dma_bidRegForm.set("signkeyKd", res.signerDN);
        dma_bidRegForm.set("signKdDate", res.certi_dt);
        com.sbm.execute($p, sbm_saveCertBidMst);
      }).catch(function (error) {
        console.error("인증 처리 중 오류 발생:", error);
        com.win.alert($p, "인증 처리 중 오류가 발생했습니다.");
      });
    }
  });
};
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
        value: dma_bidRegForm.get("bidId")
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
scwin.sbm_saveCertBidMst_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "공인인증이 정상처리되었습니다.");
    com.sbm.execute($p, sbm_getBidInfo);
  }
};

/**
 * 담당/마감 버튼 onclick
 */
scwin.btn_modify_onclick = function (e) {
  com.win.confirm($p, "현재담당 또는 마감일자를 수정하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc()) {
        return;
      }
      let valInfo1 = [{
        id: "bidMsgNo",
        mandatory: true
      }, {
        id: "bidSts",
        mandatory: true
      }];
      var valInfo2 = [{
        id: "bidDay",
        mandatory: true
      }, {
        id: "bidOpenDay",
        mandatory: true
      }, {
        id: "bidFromDay",
        mandatory: true
      }, {
        id: "bidToDay",
        mandatory: true
      }, {
        id: "bidTime",
        mandatory: true
      }];
      if (!com.data.validateGroup($p, grp_form1, valInfo1) || !com.data.validateGroup($p, grp_form2, valInfo2)) {
        return;
      }
      com.sbm.execute($p, sbm_saveBidCurntPersonAndDates);
    }
  });
};
scwin.sbm_saveBidCurntPersonAndDates_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "담당/마감이 수정되었습니다.");
  }
};

/**
 * 재입찰 버튼 onclick
 */
scwin.btn_reBid_onclick = function (e) {
  com.win.confirm($p, "재입찰하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc()) {
        return;
      }
      let valInfo1 = [{
        id: "bidMsgNo",
        mandatory: true
      }, {
        id: "bidSts",
        mandatory: true,
        valFunc: function (value) {
          if (value !== "G") {
            return "입찰상태가 유찰일때만 재입찰 가능합니다.";
          }
        }
      }];
      if (!com.data.validateGroup($p, grp_form1, valInfo1)) {
        return false;
      }
      com.sbm.execute($p, sbm_saveReBid);
    }
  });
};
scwin.sbm_saveReBid_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "재입찰 처리되었습니다.");
    com.sbm.execute($p, sbm_getBidInfo);
  }
};

/**
 * 입찰방식 변경
 */
scwin.sbx_bidWay_onchange = function (info) {
  if (info.newValue === 'D') {
    ipt_remark.setValue("1. 입찰참가격 : 당사로부터 승인된 공급업체\n" + "2. 입찰보증금 : 없음\n" + "3. 입찰자 결정방법 : 입찰방식에 따름.\n" + "- 입찰 기간 종료 시, 공고된 방식조건대로 낙찰됨.\n" + "- 업체선정 입찰방식 : 입찰방식 중 [업체선정] 시 입찰/낙찰 단가가 확정단가가 아닌\n" + "  예상단가로서 업체 선정 용도로 참고하기 위함.\n" + "4. 입찰 무효 : 업체의 정보나 입찰 정보가 사실과 다를 시 입찰 무효처리 가능함.\n" + "5. 낙찰과는 별개로 계약성립은 별도 계약서 체결 절차가 필요함.\n" + "6. 재입찰 및 재공고입찰 : 입찰공고 참고\n" + "7. 입찰 취소 : 낙찰자 선정 前 사업계획 변경 등 불가피한 사유가 있을 경우 입찰 취소할 수 있음.\n" + "8. 입찰 안내 : 안내 미숙지로 인해 발생하는 모든 책임은 입찰자에게 있음.");
  } else {
    ipt_remark.setValue('');
  }
};

/**
 * 입찰대상 품목 추가 버튼 onclick
 */
scwin.btn_addBidItem_onclick = function (e) {
  if (!validateNewDoc() || !validateForPartnerAndRefEmp()) {
    return;
  }
  var idx = com.data.insertRow($p, grd_bidItem);
  dlt_bidItemList.setCellData(idx, "bidMsgNo", dma_bidRegForm.get("bidMsgNo"));
  dlt_bidItemList.setCellData(idx, "unit", "EA");
  dlt_bidItemList.setCellData(idx, "curr", "KRW");
  grd_bidItem.setFocusedCell(idx, "bidPart", true);
};

/**
 * 입찰대상 품목 onafteredit
 */
scwin.grd_bidItem_onafteredit = function (row, col, value) {
  let colId = grd_bidItem.getColumnID(col);
  if (colId === "bidPart") {
    if (value) {
      dma_bidItemDesc.set("bidPart", value);
      com.sbm.execute($p, sbm_getBidItemDesc);
    }
  }
};
scwin.sbm_getBidItemDesc_submitdone = function (e) {
  let selectedRowIndex = grd_bidItem.getFocusedRowIndex();
  dlt_bidItemList.setRowJSON(selectedRowIndex, dma_bidItemDesc.getJSON(), true);

  // fileNm 유무에 따라 도면 버튼 활성 컨트롤
  let fileNm = dma_bidItemDesc.get("fileNm");
  if (fileNm == null || fileNm == '') {
    grd_bidItem.setCellDisabled(selectedRowIndex, "draw", true);
  } else {
    grd_bidItem.setCellDisabled(selectedRowIndex, "draw", false);
  }
};

/**
 * 입찰대상 품목 삭제 버튼 onclick
 */
scwin.btn_deleteBidItem_onclick = function (e) {
  com.win.confirm($p, "삭제하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc() || !validateForPartnerAndRefEmp()) {
        return;
      }
      if (grd_bidItem.getDataLength() === 0) {
        com.win.alert($p, "삭제할 데이터가 없습니다.");
        return;
      }
      let selectedRowIndex = grd_bidItem.getFocusedRowIndex();
      dlt_bidItemList.removeRow(selectedRowIndex);
    }
  });
};

/**
 * 입찰대상 도면 버튼 클릭 이벤트 (2025.07.08 제거요청)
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

/**
 * 입찰대상 거래처 추가 버튼 onclick
 */
scwin.btn_addBidVendor_onclick = function (e) {
  if (!validateNewDoc() || !validateForPartnerAndRefEmp()) {
    return;
  }
  let rowsJSON = [];
  let data = {
    data: rowsJSON,
    callbackFn: "scwin.searchBidPartnerCallback"
  };
  let options = {
    id: "bidPartnerPopup",
    popupName: "거래처 정보",
    modal: true,
    width: 680,
    height: 430
  };
  com.win.openPopup($p, "/ui/bidding/popup/bidPartnerPopup.xml", options, data);
};

/**
 * 입찰대상 거래처 팝업 callback
 */
scwin.searchBidPartnerCallback = function (returnValue) {
  let selectedBidPartnerList = returnValue;
  for (var i = 0; i < selectedBidPartnerList.length; i++) {
    // 중복데이터 제거
    let matchedData = dlt_bidPartnerList.getMatchedData('partnerId', selectedBidPartnerList[i].partnerId);
    if (matchedData.length === 0) {
      dlt_bidPartnerList.setRowJSON(dlt_bidPartnerList.getRowCount(), selectedBidPartnerList[i]);
    }
  }

  // 250630 입찰대상거래처 추가/삭제 시 저장
  com.sbm.execute($p, sbm_saveBidPartnerList);
};

/**
 * 입찰대상 거래처 삭제 버튼 onclick
 */
scwin.btn_deleteBidVendor_onclick = function (e) {
  com.win.confirm($p, "삭제하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc() || !validateForPartnerAndRefEmp()) {
        return;
      }
      if (grd_bidPartner.getDataLength() === 0) {
        com.win.alert($p, "삭제할 데이터가 없습니다.");
        return;
      }
      let selectedRowIndex = grd_bidPartner.getFocusedRowIndex();
      dlt_bidPartnerList.removeRow(selectedRowIndex);
    }
  });

  // 250630 입찰대상거래처 추가/삭제 시 저장
  com.sbm.execute($p, sbm_saveBidPartnerList);
};

/**
 * 참조사원 추가 버튼 onclick
 */
scwin.btn_addRefEmp_onclick = function (e) {
  if (!validateNewDoc() || !validateForPartnerAndRefEmp()) {
    return;
  }
  let rowsJSON = [];
  let data = {
    data: rowsJSON,
    callbackFn: "scwin.searchRefEmpInfoCallback"
  };
  let options = {
    id: "refEmpInfoPopup",
    popupName: "사원 정보",
    modal: true,
    width: 680,
    height: 430
  };
  com.win.openPopup($p, "/ui/bidding/popup/refEmpInfoPopup.xml", options, data);
};

/**
 * 참조사원 팝업 callback
 */
scwin.searchRefEmpInfoCallback = function (returnValue) {
  let selectedRefEmpInfoList = returnValue;
  for (var i = 0; i < selectedRefEmpInfoList.length; i++) {
    // 중복데이터 제거
    let matchedData = dlt_refEmpList.getMatchedData('id', selectedRefEmpInfoList[i].id);
    if (matchedData.length === 0) {
      dlt_refEmpList.setRowJSON(dlt_refEmpList.getRowCount(), selectedRefEmpInfoList[i]);
    }
  }
  // 250630 참조사원 추가/삭제 시 저장
  com.sbm.execute($p, sbm_saveRefEmpList);
};

/**
 * 참조사원 삭제 버튼 onclick
 */
scwin.btn_deleteRefEmp_onclick = function (e) {
  com.win.confirm($p, "삭제하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc() || !validateForPartnerAndRefEmp()) {
        return;
      }
      if (grd_refEmp.getDataLength() === 0) {
        com.win.alert($p, "삭제할 데이터가 없습니다.");
        return;
      }
      let selectedRowIndex = grd_refEmp.getFocusedRowIndex();
      dlt_refEmpList.removeRow(selectedRowIndex);

      // 250630 참조사원 추가/삭제 시 저장
      com.sbm.execute($p, sbm_saveRefEmpList);
    }
  });
};

/**
 * 저장 버튼 onclick
 */
scwin.btn_save_onclick = function (e) {
  com.win.confirm($p, "저장하시겠습니까?", function (res) {
    if (res.clickValue) {
      let valInfo1 = [{
        id: "bidMsgNo",
        mandatory: true
      }, {
        id: "bidKind",
        mandatory: true
      }, {
        id: "bidWay",
        mandatory: true
      }, {
        id: "bidSts",
        mandatory: true,
        valFunc: function (value) {
          if (!["A", "E"].includes(value)) {
            return "입찰상태가 작성중/재입찰일때만 저장 가능합니다.";
          }
        }
      }, {
        id: "bidAuctInfo",
        mandatory: true
      }, {
        id: "bidId",
        mandatory: true
      }];
      var valInfo2 = [{
        id: "dlvCon",
        mandatory: true
      }, {
        id: "dlvTerms",
        mandatory: true
      }, {
        id: "bidDay",
        mandatory: true
      }, {
        id: "bidOpenDay",
        mandatory: true,
        valFunc: function (value) {
          // 개찰예정일이 입찰기간(TO)보다 이전이면 입찰기간(TO)으로 변경
          let bidToDay = dma_bidRegForm.get("bidToDay");
          if (value < bidToDay) {
            dma_bidRegForm.set("bidOpenDay", bidToDay);
          }
        }
      }, {
        id: "bidFromDay",
        mandatory: true
      }, {
        id: "bidToDay",
        mandatory: true
      }, {
        id: "bidTime",
        mandatory: true,
        valFunc: scwin.validateTimeFormat
      }];
      var valInfo3 = [{
        id: "bidPersonNm",
        mandatory: true
      }, {
        id: "bidCurntPersonNm",
        mandatory: true
      }, {
        id: "bidSubject",
        mandatory: true
      }];
      if (!com.data.validateGroup($p, grp_form1, valInfo1) || !com.data.validateGroup($p, grp_form2, valInfo2) || !com.data.validateGroup($p, grp_form3, valInfo3)) {
        return;
      }

      // 입찰대상 품목 저장 유효성 검사
      if (!validateSaveBidItemList()) {
        return;
      }
      com.sbm.execute($p, sbm_saveBidReg);
    }
  });
};
scwin.sbm_saveBidReg_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    isNewDoc = false;
    const fileModifiedCount = udc_fileMultiUpload.getUpdatedFile().length;
    if (fileModifiedCount > 0) {
      const datakey = dma_bidRegForm.get("bidMsgNo");
      udc_fileMultiUpload.startFileUpload(datakey);
    }
    com.win.alert($p, "저장되었습니다.");
    // com.sbm.execute(sbm_getBidInfo);
  }
};

/**
 * 파일 업로드 완료 후 호출되는 콜백 함수
 * @param {String} isSuccess 파일 전송 성공 여부 (1개라도 업로드에 실패한 파일이 있으면 false를 반환함)
 */
scwin.udc_fileMultiUploadBasic_onFileUploadDone = function (isSuccess) {
  console.log("isSuccess ==== ", isSuccess);
  com.sbm.execute($p, sbm_getBidInfo);
};
function validateNewDoc() {
  if (isNewDoc) {
    com.win.alert($p, "저장된 입찰관리번호가 아닙니다.");
    return false;
  }
  return true;
}
function validateForPartnerAndRefEmp() {
  let valInfo1 = [{
    id: "bidMsgNo",
    mandatory: true
  }, {
    id: "bidSts",
    mandatory: true,
    valFunc: function (value) {
      if (!["A", "E"].includes(value)) {
        return "입찰상태가 작성중일때만 추가/삭제 가능합니다.";
      }
    }
  }];
  if (!com.data.validateGroup($p, grp_form1, valInfo1)) {
    return false;
  }
  return true;
}

/**
 * 입찰대상 품목 저장 유효성검사
 */
function validateSaveBidItemList() {
  let bidKind = dlt_elecCommonCodeBBKIND.getAllJSON().find(obj => obj.COM_CD === dma_bidRegForm.get("bidKind"));
  if (dlt_bidItemList.getRowCount() > 1 && bidKind.cd2 === 'S') {
    com.win.alert($p, "단일품목만 입력할 수 있는 입찰유형입니다.");
    return false;
  }
  let valInfo = [{
    id: "bidPart",
    mandatory: true
  }, {
    id: "bidPartSpec",
    mandatory: true
  }, {
    id: "unit",
    mandatory: true
  }, {
    id: "curr",
    mandatory: true
  }, {
    id: "basicPrice",
    mandatory: true
  }];
  if (!com.data.validateGridView($p, grd_bidItem, valInfo)) {
    return false;
  }
  return true;
}
scwin.inputFormat = function (data) {
  if (!com.util.isEmpty($p, data) && data.length === 6) {
    return data.substring(0, 2) + ":" + data.substring(2, 4) + ":" + data.substring(4, 6);
  }
  return data;
};
scwin.validateTimeFormat = function (data) {
  if (!/^\d{6}$/.test(data)) {
    return "시간 형식이 올바르지 않습니다. (예: 125000)";
  }
  const hh = parseInt(data.substring(0, 2), 10);
  const mm = parseInt(data.substring(2, 4), 10);
  const ss = parseInt(data.substring(4, 6), 10);
  if (hh < 0 || hh > 23) return "시간(HH)은 00~23 사이여야 합니다.";
  if (mm < 0 || mm > 59) return "분(MM)은 00~59 사이여야 합니다.";
  if (ss < 0 || ss > 59) return "초(SS)는 00~59 사이여야 합니다.";
};

//달력 열기 이외의 영역을 클릭한 경우 달력 닫기
scwin.div_body_onclick = function (e) {
  var obj = e.composedPath()[0];
  udc_cal.hideCalendar($(obj).prop("id"));
};
}}}]},{T:1,N:'w2:require',A:{as:'udc_fromToCalendar',type:'page',variableClone:'true',src:'/cm/udc/fromToCalendar.xml'}},{T:1,N:'w2:require',A:{as:'udc_fileMultiUploadBasic4',type:'page',variableClone:'true',src:'/cm/udc/fileMultiUploadBasic4.xml'}}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'div_body',style:'','ev:onclick':'scwin.div_body_onclick'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'table-head'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'right'},E:[{T:1,N:'xf:trigger',A:{style:'',id:'btn_newDoc',type:'button',class:'btn_cm ico-refresh','ev:onclick':'scwin.btn_newDoc_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'새문서'}]}]},{T:1,N:'xf:trigger',A:{style:'',id:'btn_delete',type:'button',class:'btn_cm ico-trash','ev:onclick':'scwin.btn_delete_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'삭제/취소'}]}]},{T:1,N:'xf:trigger',A:{style:'',id:'btn_cert',type:'button',class:'btn_cm ico-auth','ev:onclick':'scwin.btn_cert_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'공인인증등록'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-extend',id:'btn_modify',style:'',type:'button','ev:onclick':'scwin.btn_modify_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'담당/마감'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-end','ev:onclick':'scwin.btn_reBid_onclick',id:'btn_reBid',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'재입찰'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue ','ev:onclick':'scwin.btn_save_onclick',id:'btn_save',style:'width:80px;',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'grp_form1',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'관리 번호'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:180px;',id:'ipt_bidMsgNo',class:'',readOnly:'true',ref:'data:dma_bidRegForm.bidMsgNo'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'관련문서번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:180px;',id:'ipt_bidNo',class:'',ref:'data:dma_bidRegForm.bidNo'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'입찰유형'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{submenuSize:'auto',ref:'data:dma_bidRegForm.bidKind',appearance:'minimal',disabledClass:'w2selectbox_disabled',chooseOption:'true',style:'width:180px;',disabled:'false',id:'sbx_bidKind',allOption:'',direction:'auto',chooseOptionLabel:''},E:[{T:1,N:'xf:choices'}]}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'입찰방식'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{ref:'data:dma_bidRegForm.bidWay',submenuSize:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',chooseOption:'true',disabled:'false',style:'width:180px;',allOption:'',id:'sbx_bidWay',direction:'auto',chooseOptionLabel:'','ev:onchange':'scwin.sbx_bidWay_onchange'},E:[{T:1,N:'xf:choices'}]}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'입찰상태'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'true',direction:'auto',disabled:'true',disabledClass:'w2selectbox_disabled',id:'sbx_bidSts',ref:'data:dma_bidRegForm.bidSts',style:'width:180px;',submenuSize:'auto',chooseOptionLabel:'$blank'},E:[{T:1,N:'xf:choices'}]}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'낙찰통보'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{ref:'data:dma_bidRegForm.bidAuctInfo',submenuSize:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',chooseOption:'true',disabled:'false',style:'width:180px;',allOption:'',id:'sbx_bidAuctInfo',direction:'auto',chooseOptionLabel:''},E:[{T:1,N:'xf:choices'}]}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'경동'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:group',A:{id:'div_bidId',class:'search-inp'},E:[{T:1,N:'xf:trigger',A:{type:'button',style:'',id:'btn_bidIdPop',class:'btn-srch','ev:onclick':'scwin.btn_bidIdPop_onclick'}},{T:1,N:'xf:input',A:{style:'width:38%;',id:'ipt_bidId',class:'',readOnly:'true',ref:'data:dma_bidRegForm.bidId'}},{T:1,N:'xf:input',A:{style:'width:60%;margin-left:5px;',id:'ipt_bidIdNm',class:'',readOnly:'true',ref:'data:dma_bidRegForm.bidIdNm','ev:onclick':'scwin.ipt_bidIdNm_onclick'}}]}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'사업자번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidBizNo',class:'',ref:'data:dma_bidRegForm.bidBizNo'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'주소'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidAddress',class:'',ref:'data:dma_bidRegForm.bidAddress'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'grp_form2',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'납품조건'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'true',chooseOptionLabel:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'sbx_dlvCon',ref:'data:dma_bidRegForm.dlvCon',style:'width:180px;',submenuSize:'auto'},E:[{T:1,N:'xf:choices'}]}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'인도조건'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'true',chooseOptionLabel:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'sbx_dlvTerms',ref:'data:dma_bidRegForm.dlvTerms',style:'width:180px;',submenuSize:'auto'},E:[{T:1,N:'xf:choices'}]}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'제출서류'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'true',chooseOptionLabel:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'sbx_bidDoc',ref:'data:dma_bidRegForm.bidDoc',style:'width:180px;',submenuSize:'auto'},E:[{T:1,N:'xf:choices'}]}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'공고일'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'w2:inputCalendar',A:{style:'width:100%;',id:'ipt_bidDay',calendarValueType:'yearMonthDate',ref:'data:dma_bidRegForm.bidDay'}}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'개찰예정일'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'w2:inputCalendar',A:{style:'width:130px;',id:'ipt_bidOpenDay',calendarValueType:'yearMonthDate',ref:'data:dma_bidRegForm.bidOpenDay'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'입찰기간'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'w2:udc_fromToCalendar',A:{refStDt:'bidFromDay',refDataMap:'dma_bidRegForm',style:'',id:'udc_cal',refEdDt:'bidToDay'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'마감시간'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidTime',placeholder:'00:00:00',class:'',ref:'data:dma_bidRegForm.bidTime',dataType:'time',displayFormatter:'scwin.inputFormat',initValue:'000000',maxlength:'6'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'2'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:5px;',id:'grp_form3',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'입찰담당'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidPersonNm',class:'',readOnly:'true',ref:'data:dma_bidRegForm.bidPersonNm'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'입찰부서'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidDeptNm',class:'',readOnly:'true',ref:'data:dma_bidRegForm.bidDeptNm'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'현재담당'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:group',A:{id:'div_bidCurntPerson',class:'search-inp'},E:[{T:1,N:'xf:input',A:{class:'',id:'ipt_bidCurntPersonNm',style:'width:100%;',readOnly:'true',ref:'data:dma_bidRegForm.bidCurntPersonNm','ev:onclick':'scwin.ipt_bidCurntPersonNm_onclick'}},{T:1,N:'xf:trigger',A:{type:'button',style:'',id:'btn_empInfoPop',class:'btn-srch','ev:onclick':'scwin.btn_curntPersonPop_onclick'}}]}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'전화'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'ipt_bidDeptTel',style:'width:100%;',ref:'data:dma_bidRegForm.bidDeptTel'}}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'HP'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'ipt_bidHp',style:'width:100%;',ref:'data:dma_bidRegForm.bidPersonHp'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'입찰명'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'3'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_bidSubject',class:'',ref:'data:dma_bidRegForm.bidSubject'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'2'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'비고'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'5'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:textarea',A:{id:'ipt_remark',style:'width:794px;height:70px;',ref:'data:dma_bidRegForm.remark'}}]},{T:1,N:'xf:group',A:{class:'',style:'',tagname:'td'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'2'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]}]}]}]}]},{T:1,N:'w2:textbox',A:{style:'',id:'',label:'',class:'desc1'}},{T:1,N:'xf:group',A:{class:'table-head',id:''},E:[{T:1,N:'w2:textbox',A:{class:'title1',id:'',label:'입찰대상 품목',style:'margin-bottom:0;'}},{T:1,N:'xf:group',A:{class:'right',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm  ico-plus',id:'btn_addBidItem',style:'',type:'button','ev:onclick':'scwin.btn_addBidItem_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm  ico-trash',id:'btn_deleteBidItem',style:'',type:'button','ev:onclick':'scwin.btn_deleteBidItem_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'삭제'}]}]}]}]},{T:1,N:'xf:group',A:{class:'table1 type-small',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',checkAllType:'false',class:'type-small',dataList:'data:dlt_bidItemList',keepDefaultColumnWidth:'true',rowNumVisible:'false','ev:onafteredit':'scwin.grd_bidItem_onafteredit','ev:oncellclick':'scwin.grd_bidItem_oncellclick',copyType:'default',visibleRowNum:'3',rowStatusHeaderValue:'상태',rowStatusVisible:'false',hideDeletedRow:'true',focusMode:'cell',id:'grd_bidItem',style:'min-height:100px;margin-bottom:40px;',dataDragSelect:'`',tooltipDisplay:'true'},E:[{T:1,N:'w2:caption',A:{id:'caption1',style:'',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{id:'header1',style:''},E:[{T:1,N:'w2:row',A:{id:'row1',style:''},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',id:'column28',value:'입찰관리번호',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',id:'column29',value:'순번',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'50',inputType:'text',id:'column8',value:'품목',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',id:'column7',value:'품목내역',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'30',inputType:'text',id:'column6',value:'단위',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'40',inputType:'text',id:'column5',value:'예상수량',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'30',inputType:'text',id:'column4',value:'통화',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'50',inputType:'text',id:'column3',value:'기준단가',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',id:'column36',value:'dokar',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'30',inputType:'text',id:'column2',value:'PDF',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'30',inputType:'text',id:'column18',value:'도면',displayMode:'label',hidden:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',id:'column19',value:'비고',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{id:'gBody1',style:''},E:[{T:1,N:'w2:row',A:{id:'row2',style:''},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',id:'bidMsgNo',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',id:'psnr',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'50',inputType:'text',id:'bidPart',displayMode:'label',embeddedInput:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',id:'bidPartSpec',displayMode:'label',embeddedInput:'true'}},{T:1,N:'w2:column',A:{width:'30',inputType:'select',id:'unit',displayMode:'label',ref:'',class:'customEmbedded type-select'},E:[{T:1,N:'w2:choices',E:[{T:1,N:'w2:item',E:[{T:1,N:'w2:label',E:[{T:4,cdata:'EA'}]},{T:1,N:'w2:value',E:[{T:4,cdata:'EA'}]}]},{T:1,N:'w2:item',E:[{T:1,N:'w2:label',E:[{T:4,cdata:'KG'}]},{T:1,N:'w2:value',E:[{T:4,cdata:'KG'}]}]},{T:1,N:'w2:item',E:[{T:1,N:'w2:label',E:[{T:4,cdata:'인'}]},{T:1,N:'w2:value',E:[{T:4,cdata:'PER'}]}]}]}]},{T:1,N:'w2:column',A:{defaultValue:'0',dataType:'number',width:'40',displayFormat:'#,###',inputType:'text',id:'qty',displayMode:'label',embeddedInput:'true'}},{T:1,N:'w2:column',A:{width:'30',inputType:'select',id:'curr',displayMode:'label',ref:'',class:'customEmbedded type-select'},E:[{T:1,N:'w2:choices',E:[{T:1,N:'w2:item',E:[{T:1,N:'w2:label',E:[{T:4,cdata:'KRW'}]},{T:1,N:'w2:value',E:[{T:4,cdata:'KRW'}]}]},{T:1,N:'w2:item',E:[{T:1,N:'w2:label',E:[{T:4,cdata:'USD'}]},{T:1,N:'w2:value',E:[{T:4,cdata:'USD'}]}]},{T:1,N:'w2:item',E:[{T:1,N:'w2:label',E:[{T:4,cdata:'EUR'}]},{T:1,N:'w2:value',E:[{T:4,cdata:'EUR'}]}]}]}]},{T:1,N:'w2:column',A:{defaultValue:'0',width:'50',inputType:'text',id:'basicPrice',displayMode:'label',dataType:'number',displayFormat:'#,###',cembeddedInput:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',id:'dokar',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'30',inputType:'text',id:'fileNm',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'30',inputType:'button',id:'draw',value:'열기',displayMode:'label',disabled:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',id:'rmk',displayMode:'label',embeddedInput:'true'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:40px;',id:'',class:'wrap-type1'},E:[{T:1,N:'xf:group',A:{id:'',class:'type-small'},E:[{T:1,N:'xf:group',A:{id:'',class:'title'},E:[{T:1,N:'xf:group',A:{id:'',class:'tit'},E:[{T:1,N:'w2:textbox',A:{style:'',id:'',label:'입찰대상 거래처',class:'title1'}}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'right'},E:[{T:1,N:'xf:trigger',A:{style:'',id:'btn_addBidVendor',type:'button',class:'btn_cm  ico-plus','ev:onclick':'scwin.btn_addBidVendor_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{style:'',id:'btn_deleteBidVendor',type:'button',class:'btn_cm  ico-trash','ev:onclick':'scwin.btn_deleteBidVendor_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'삭제'}]}]}]}]},{T:1,N:'w2:gridView',A:{captionTitle:'','ev:oncellclick':'scwin.grd_bidMst_oncellclick',scrollByColumnAdaptive:'false',rowNumVisible:'false',rowStatusWidth:'',useCtrlOnMultisort:'true',checkReadOnlyOnCut:'',keepDefaultColumnWidth:'true',scrollByColumn:'false',rowStatusHeaderValue:'상태',fixedRow:'0',adaptive:'',focusMode:'row',rowStatusVisible:'false',tooltipDisplay:'true',dataList:'data:dlt_bidPartnerList',filterFocusMode:'',style:'min-height:100px;',autoFit:'allColumn',id:'grd_bidPartner',visibleRowNum:'3',useCtrlKey:'false',class:'wq_gvw',fixedRightColumn:'0',readOnly:'true',hideDeletedRow:'true',copyType:'native'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column2',value:'거래처코드',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column1',value:'거래처명',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',readOnly:'true',id:'partnerId',value:'',displayMode:'label',displayFormatter:'com.data.formatPartnerId'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',readOnly:'true',id:'partnerNm',value:'',displayMode:'label'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'type-small'},E:[{T:1,N:'xf:group',A:{id:'',class:'title'},E:[{T:1,N:'xf:group',A:{id:'',class:'tit'},E:[{T:1,N:'w2:textbox',A:{style:'',id:'',label:'참조사원',class:'title1'}}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'right'},E:[{T:1,N:'xf:trigger',A:{style:'',id:'btn_addRefEmp',type:'button',class:'btn_cm  ico-plus','ev:onclick':'scwin.btn_addRefEmp_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{style:'',id:'btn_deleteRefEmp',type:'button',class:'btn_cm  ico-trash','ev:onclick':'scwin.btn_deleteRefEmp_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'삭제'}]}]}]}]},{T:1,N:'w2:gridView',A:{captionTitle:'','ev:oncellclick':'scwin.grd_bidMst_oncellclick',scrollByColumnAdaptive:'false',rowNumVisible:'false',rowStatusWidth:'',useCtrlOnMultisort:'true',checkReadOnlyOnCut:'',keepDefaultColumnWidth:'true',scrollByColumn:'false',rowStatusHeaderValue:'상태',fixedRow:'0',adaptive:'',focusMode:'row',tooltipDisplay:'true',dataList:'data:dlt_refEmpList',filterFocusMode:'',style:'min-height:100px;',autoFit:'allColumn',id:'grd_refEmp',visibleRowNum:'3',useCtrlKey:'false',class:'wq_gvw',fixedRightColumn:'0',readOnly:'true',hideDeletedRow:'true',copyType:'native'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column9',value:'사번',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column10',value:'성명',displayMode:'label'}},{T:1,N:'w2:column',A:{hidden:'true',width:'70',inputType:'text',style:'',id:'column2',value:'부서코드',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column1',value:'부서명',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'id',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'name',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'deptCd',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'deptNm',value:'',displayMode:'label'}}]}]}]}]}]},{T:1,N:'w2:textbox',A:{style:'',id:'',label:'파일첨부',class:'title1'}},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:''}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'파일첨부'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'w2:udc_fileMultiUploadBasic4',A:{filter:'gif, jpg, bmp, png, zip, txt, ppt, pptx, xls, xlsx, doc, docx, xml, csv, pdf',maxFileCount:'10',style:'width: 100%;height: 191px;',totalFileSize:'2009715200',maxFileSize:'536870912',fileGrpSeq:'',id:'udc_fileMultiUpload'}}]}]}]}]}]}]}]}]})