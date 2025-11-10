/*amd /ui/contract/contReg.xml 69408 a6e1c6c6b513ff0bb09430ddf576fb91c6d90c52e829ec20264aebc61046d327 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'w2:MSA'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_contReg',firstSet:'true'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'contMsgNo',name:'관리번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contNo',name:'관련문서번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contSts',name:'계약상태',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contBiz',name:'계약업무',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contKind',name:'계약유형',dataType:'text'}},{T:1,N:'w2:key',A:{id:'autoRenewYn',name:'자동연장여부',dataType:'text',defaultValue:'N'}},{T:1,N:'w2:key',A:{id:'autoAlarmKind',name:'만료통보',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contSecrty',name:'문서 보안등급',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contSubject',name:'계약명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contId',name:'회사아이디',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contIdNm',name:'경동',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contBizNo',name:'사업자번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contAddress',name:'주소',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contRep',name:'대표자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPerson',name:'계약담당',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPersonNm',name:'계약담당',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contDept',name:'담당부서',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contDeptNm',name:'담당부서명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contDeptTel',name:'부서 전화번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contCurntPerson',name:'현재담당',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contCurntPersonNm',name:'현재담당',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contCenterId',name:'지역코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerId',name:'계약 거래처코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerNm',name:'협력업체',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerAddr',name:'거래처 주소',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerZip',name:'거래처 우편번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerRep',name:'거래처 대표자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerBizNo',name:'거래처 사업자번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerTel',name:'거래처 전화번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerHp',name:'거래처 휴대폰번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerFax',name:'거래처 팩스번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerBizNm',name:'거래처 업종',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contDay',name:'작성일자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contFromDay',name:'계약기간',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contToDay',name:'계약기간',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signkeyKd',name:'경동 공인인증키',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signKdEmp',name:'경동 인증 담당자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signKdDate',name:'경동 공인인증일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signkeyPartner',name:'거래처 공인인증키',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signPartner',name:'인증 거래처코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signPartnerDate',name:'거래처 공인인증일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signkeyCnclKd',name:'경동 공인인증키 취소?',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signKdCnclEmp',name:'경동 취소담당자?',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signKdCnclDate',name:'경동 취소일자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signkeyCnclPartner',name:'거래처 공인인증키 취소?',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signCnclPartner',name:'취소 거래처코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signCnclPtnrDate',name:'취소일자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'remark',name:'비고',dataType:'text'}},{T:1,N:'w2:key',A:{id:'deleteYn',name:'삭제여부',dataType:'text'}},{T:1,N:'w2:key',A:{id:'updateId',name:'수정자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'updateDate',name:'수정일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'createId',name:'등록자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'createDate',name:'등록일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'docuYn',name:'문서여부',dataType:'text',defaultValue:'N'}},{T:1,N:'w2:key',A:{id:'partnerYn',name:'협력사여부',dataType:'text',defaultValue:'N'}},{T:1,N:'w2:key',A:{id:'confirmYn',name:'수정가능여부',dataType:'text'}},{T:1,N:'w2:key',A:{id:'empNo',name:'empNo',dataType:'text'}},{T:1,N:'w2:key',A:{id:'formatContFromDay',name:'formatContFromDay',dataType:'text'}},{T:1,N:'w2:key',A:{id:'formatContToDay',name:'formatContToDay',dataType:'text'}},{T:1,N:'w2:key',A:{id:'companyNm',name:'companyNm',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contKdOk',name:'contKdOk',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerOk',name:'contPartnerOk',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_file',repeatNode:'map',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'clsfct1',name:'분류코드1',dataType:'text'}},{T:1,N:'w2:column',A:{id:'clsfct2',name:'분류코드2',dataType:'text'}},{T:1,N:'w2:column',A:{id:'clsfct3',name:'분류코드3',dataType:'text'}},{T:1,N:'w2:column',A:{id:'classType',name:'분류',dataType:'text'}},{T:1,N:'w2:column',A:{id:'psnr',name:'개인순번',dataType:'number'}},{T:1,N:'w2:column',A:{id:'floc',name:'업로드위치',dataType:'text'}},{T:1,N:'w2:column',A:{id:'fname',name:'원본파일명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deleteYn',name:'삭제여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'createDate',name:'생성일시',dataType:'text'}},{T:1,N:'w2:column',A:{id:'checkYn',name:'체크여부',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_contAuth',firstSet:'true'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'contSts',name:'계약상태',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contBiz',name:'계약업무',dataType:'text'}},{T:1,N:'w2:key',A:{id:'partnerId',name:'partnerId',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search',firstSet:'true'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'contMsgNo',name:'관리번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'empNo',name:'empNo',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_fileSearch'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'clsfct1',name:'clsfct1',dataType:'text'}},{T:1,N:'w2:key',A:{id:'clsfct2',name:'clsfct2',dataType:'text'}},{T:1,N:'w2:key',A:{id:'clsfct3',name:'clsfct2',dataType:'text'}},{T:1,N:'w2:key',A:{id:'classType',name:'classType',dataType:'text'}},{T:1,N:'w2:key',A:{id:'psnr',name:'psnr',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{id:'dlt_emp',baseNode:'list',repeatNode:'map','ev:oncelldatachange':'scwin.dlt_emp_oncelldatachange'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'chkYn',name:'chkYn',dataType:'text'}},{T:1,N:'w2:column',A:{id:'contMsgNo',name:'계약번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'id',name:'사번',dataType:'text'}},{T:1,N:'w2:column',A:{id:'name',name:'사원명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'delYn',name:'삭제여부',dataType:'text',defaultValue:'N'}},{T:1,N:'w2:column',A:{id:'deptCd',name:'부서코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deptNm',name:'부서명',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{id:'dlt_dept',baseNode:'list',repeatNode:'map','ev:oncelldatachange':'scwin.dlt_dept_oncelldatachange'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'chkYn',name:'chkYn',dataType:'text'}},{T:1,N:'w2:column',A:{id:'contMsgNo',name:'계약번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deptCd',name:'부서코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'delYn',name:'삭제여부',dataType:'text',defaultValue:'N'}},{T:1,N:'w2:column',A:{id:'deptNm',name:'부서명',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getContMstDtl',ref:'data:json,dma_search',target:'data:json,["dma_contReg", "dlt_dept", "dlt_emp", "dlt_conFile"]',action:'/api/contract/getContMstDtl',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getContMstDtl_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_getFileList',ref:'data:json,dma_fileSearch',target:'data:json,dlt_file',action:'/api/file/getFileList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중입니다.','ev:submit':'','ev:submitdone':'scwin.sbm_getFileList_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getNextContMsgNo',ref:'',target:'data:json,["dma_contReg"]',action:'/api/contract/getNextContMsgNo',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getNextContMsgNo_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_saveContMst',ref:'data:json,[{"action":"modified","id":"dma_contReg"}, "dlt_dept", "dlt_emp"]',target:'',action:'/api/contract/saveContMst',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_saveContMst_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_deleteContMst',ref:'data:json,dma_contReg',target:'',action:'/api/contract/deleteContMst',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_deleteContMst_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_saveCertContMst',ref:'data:json,{"action":"modified","id":"dma_contReg"}',target:'',action:'/api/contract/saveCertContMst',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_saveCertContMst_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_getEditAuth',ref:'data:json,dma_search',target:'data:json,dma_contAuth',action:'/api/contract/getEditAuth',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getEditAuth_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_saveCompleteContMst',ref:'data:json,{"action":"modified","id":"dma_contReg"}',target:'',action:'/api/contract/saveCompleteContMst',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_saveCompleteContMst_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_saveCancelContMst',ref:'data:json,{"action":"modified","id":"dma_contReg"}',target:'',action:'/api/contract/saveCancelContMst',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_saveCancelContMst_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_saveExtendAndEmpMst',ref:'data:json,{"action":"modified","id":"dma_contReg"}',target:'',action:'/api/contract/saveExtendAndEmpMst',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_saveExtendAndEmpMst_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_saveRefDeptList',ref:'data:json,[{"action":"modified","id":"dlt_dept"},"dma_contReg"]',target:'',action:'/api/contract/saveRefDeptList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveRefDeptList_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveRefEmpList',ref:'data:json,[{"action":"modified","id":"dlt_emp"},"dma_contReg"]',target:'',action:'/api/contract/saveRefEmpList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_saveRefEmpList_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',src:'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'}},{T:1,N:'script',A:{lazy:'false',type:'text/javascript'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.isNewDoc = false;
scwin.param = com.data.getParameter($p);
scwin.authenticationResolve = null;
scwin.isEditDept = false;
scwin.isEditEmp = false;
scwin.onpageload = function () {
  var codeOptions = [{
    "code": "AABIZK",
    "compID": "sbx_contKind"
  }, {
    "code": "AABIZC",
    "compID": "sbx_contBiz"
  }, {
    "code": "AASETY",
    "compID": "sbx_contSecrty"
  }, {
    "code": "AAEXTD",
    "compID": "sbx_contExtd"
  }, {
    "code": "AASTSS",
    "compID": "sbx_contSts"
  }];
  com.data.setElecContCommonCode($p, codeOptions);
  if (scwin.param.contMsgNo != null) {
    dma_search.set("contMsgNo", scwin.param.contMsgNo);
    com.sbm.execute($p, sbm_getContMstDtl);
    scwin.isNewDoc = false;
  }

  // 페이지로드시 파일업로드 옵션 셋팅 (이걸 안하면 console 에러발생..)
  scwin.setFileUploadOptions();
  com.win.setEnterKeyEvent($p, div_contIdNm, scwin.btn_contPop_onclick);
  com.win.setEnterKeyEvent($p, div_contCurntPersonNm, scwin.btn_empPop_onclick);
  com.win.setEnterKeyEvent($p, div_contPartnerNm, scwin.btn_partnerPop_onclick);
};
scwin.sbm_getContMstDtl_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    if (dma_contReg.get("contSts") != "A") {
      ipt_contNo.setDisabled(true);
      sbx_contBiz.setDisabled(true);
      sbx_contKind.setDisabled(true);
      sbx_contSecrty.setDisabled(true);
      ipt_contIdNm.setDisabled(true);
      ipt_contPartnerNm.setDisabled(true);
      ipt_contCurntPersonNm.setDisabled(true);
      ipt_contSubject.setDisabled(true);
      cal_contDay.setDisabled(true);
      ipt_remark.setDisabled(true);
      sbx_contExtd.setDisabled(true);
      ipt_contDeptTel.setDisabled(true);
      udc_fromToCalendar.disableCalendar("Y");
      btn_contPop.setDisabled(true);
      btn_partnerPop.setDisabled(true);
      btn_empPop.setDisabled(true);
    } else {
      ipt_contNo.setDisabled(false);
      sbx_contBiz.setDisabled(false);
      sbx_contKind.setDisabled(false);
      sbx_contSecrty.setDisabled(false);
      ipt_contIdNm.setDisabled(false);
      ipt_contPartnerNm.setDisabled(false);
      ipt_contCurntPersonNm.setDisabled(false);
      ipt_contSubject.setDisabled(false);
      cal_contDay.setDisabled(false);
      ipt_remark.setDisabled(false);
      sbx_contExtd.setDisabled(false);
      ipt_contDeptTel.setDisabled(false);
      udc_fromToCalendar.disableCalendar("N");
      btn_contPop.setDisabled(false);
      btn_partnerPop.setDisabled(false);
      btn_empPop.setDisabled(false);
    }
    dma_fileSearch.set("clsfct1", dma_contReg.get("contMsgNo"));
    dma_fileSearch.set("classType", "AA");
    udc_fileMultiUploadBasic.getFileList(dma_fileSearch.getJSON());
    com.sbm.execute($p, sbm_getFileList); // OZ Report 때문에 이 화면에 파일리스트 추가.                    

    // 계약완료이면 파일 추가/삭제 버튼 숨김
    if (dma_contReg.get("contSts") == "D") {
      udc_fileMultiUploadBasic.hideFileButton();
    }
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
    subDir: "Contract",
    filter: "pdf",
    dataKey: dma_contReg.get("contMsgNo"),
    classType: "AA"
  };

  // UDC에 옵션 설정
  udc_fileMultiUploadBasic.setFileUpload(options);
};
scwin.btn_onclick = function (type) {
  if (type == "NEW") {
    // 새문서
    scwin.newContract();
  } else if (type == "DELETE") {
    // 삭제/취소
    scwin.deleteContract();
  } else if (type == "CERT") {
    // 공인인증
    scwin.certContract();
  } else if (type == "COMPLETE") {
    // 계약완료
    scwin.completeContract();
  } else if (type == "CANCEL") {
    // 계약해지
    scwin.cancelContract();
  } else if (type == "EXTEND") {
    // 연장담당
    scwin.extendContract();
  } else {
    scwin.print();
  }
};
scwin.newContract = function (e) {
  com.sbm.execute($p, sbm_getNextContMsgNo);
};
scwin.sbm_getNextContMsgNo_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    dma_contReg.setEmptyValue(); // 초기화
    dma_contReg.set("contMsgNo", e.responseJSON.dma_contReg.contMsgNo);
    dma_contReg.set("contDay", WebSquare.date.getCurrentServerDate("yyyyMMdd"));
    dma_contReg.set("contFromDay", WebSquare.date.getCurrentServerDate("yyyyMMdd"));
    dma_contReg.set("contToDay", WebSquare.date.dateAdd(WebSquare.date.getCurrentServerDate("yyyyMMdd"), +365));
    dma_contReg.set("contSts", "A");
    dma_contReg.set("contPerson", gcm.user.memberId);
    dma_contReg.set("contPersonNm", gcm.user.memberNm);
    dma_contReg.set("contDept", gcm.user.deptCd);
    dma_contReg.set("contDeptNm", gcm.user.deptNm);
    dma_contReg.set("contCurntPerson", gcm.user.memberId);
    dma_contReg.set("contCurntPersonNm", gcm.user.memberNm);

    // 새문서 클릭 후 파일업로드 셋팅
    scwin.setFileUploadOptions();
    scwin.isNewDoc = true;
  }
};
scwin.allCopy_onclick = function (e) {
  if (dma_contReg.get("contBiz") == "SD") {
    if (dma_contReg.get("contSts") != "B") {
      com.win.alert($p, "복사하려는 계약문서 상태가 경동확인이 아닙니다.");
      return;
    }
  } else if (dma_contReg.get("contBiz") == "ZZ") {
    if (dma_contReg.get("contSts") != "D") {
      com.win.alert($p, "복사하려는 계약문서 상태가 계약완료가 아닙니다.");
      return;
    }
  }

  /* 2025.06.05 김성현매니저 삭제요청, contBiz 일반도 사용 */
  // if (dma_contReg.get("contBiz") != "SD" && dma_contReg.get("docuYn") == "Y") {
  //     com.win.alert("영업본부 에서만 서면계약을 사용합니다");
  //     return;
  // }

  let url = "/ui/contPop/contAllRegPopup.xml";
  let inputJSON = dma_contReg.getJSON();
  let data = {
    dma_contReg: dma_contReg.getJSON(),
    dlt_dept: dlt_dept.getAllJSON(),
    dlt_emp: dlt_emp.getAllJSON(),
    dlt_file: dlt_file.getAllJSON(),
    callbackFn: "scwin.allCopyPopCallback"
  };
  let options = {
    id: "ContAllRegPop",
    popupName: "일괄복사",
    width: 1600
  };
  com.win.openPopup($p, url, options, data);
};
scwin.allCopyPopCallback = function (res) {};
scwin.deleteContract = function (e) {
  com.win.confirm($p, "삭제/취소 하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc()) {
        return;
      }
      if (!validateEditAuth) {
        return;
      }
      let valInfo = [{
        id: "contMsgNo",
        mandatory: true
      }, {
        id: "contSts",
        mandatory: true,
        valFunc: function (value) {
          // A : 작성중
          // B : 경동확인
          // H : 법무팀점검
          if (!["A", "B", "H"].includes(value)) {
            return "계약서상태가 작성중/경동확인/법무팀점검만 삭제/취소 가능합니다.";
          }
        }
      }];
      if (!com.data.validateGroup($p, tbl_contReg, valInfo)) {
        return;
      }
      com.sbm.execute($p, sbm_deleteContMst);
    }
  });
};
scwin.sbm_deleteContMst_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    scwin.isNewDoc = false;
    scwin.isEditDept = false;
    scwin.isEditEmp = false;
    com.win.alert($p, "정상 처리되었습니다.");
    com.sbm.execute($p, sbm_getContMstDtl);
  }
};
scwin.certContract = function (e) {
  com.win.confirm($p, "공인인증 하시겠습니까? (사업자공인인증 필수사용)", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc()) {
        return;
      }
      if (!validateEditAuth) {
        return;
      }
      let valInfo = [{
        id: "contMsgNo",
        mandatory: true
      }, {
        id: "contBiz",
        mandatory: true,
        valFunc: function (value) {
          // ZZ : 기타
          if (["ZZ"].includes(value)) {
            return "공인인증이 필요없는 계약서입니다. 계약완료로 진행";
          }
        }
      }, {
        id: "contSts",
        mandatory: true,
        valFunc: function (value) {
          // A : 작성중
          if (!["A"].includes(value)) {
            return "계약서상태가 작성중일때만 공인인증 가능합니다.";
          }
        }
      }];
      if (!com.data.validateGroup($p, tbl_contReg, valInfo)) {
        return;
      }
      scwin.authentication().then(async function (res) {
        console.log("첫 번째 시도 res===== ", res);
        if (!res || !res.signerDN) {
          // 두 번째 시도
          console.log("두 번째 번째 시도 res===== ", res);
          return scwin.authentication();
        }
        return res;
      }).then(async function (res) {
        if (!res || !res.signerDN) {
          // 두 번째 시도
          console.log("세 번째 번째 시도 res===== ", res);
          return scwin.authentication();
        }
        return res;
      }).then(function (res) {
        if (!res || !res.signerDN) {
          com.win.alert($p, "공인인증에 실패했습니다.");
          return;
        }

        // 성공 시 처리
        dma_contReg.set("signKdDate", res.certi_dt);
        dma_contReg.set("signkeyKd", res.signerDN);
        com.sbm.execute($p, sbm_saveCertContMst);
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
        value: dma_contReg.get("contId")
      },
      // 회사코드 필수 (이게 없으면 폐기라고 나옴)
      {
        name: 'CONTENT_NO',
        value: dma_contReg.get("contMsgNo")
      },
      // 계약관리번호
      {
        name: 'CONTENT_TYPE',
        value: dma_contReg.get("contBiz")
      },
      // 계약업무
      {
        name: 'actionURL',
        value: `${location.origin}/chk_sdr_success`
      } // TODO: pdw 운영서버 주소로 변경해야함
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
  scwin.authenticationResolve(res.data);
};
scwin.sbm_saveCertContMst_submitdone = function (e) {
  if (e.responseJSON.result.STATUS == "F") {
    com.win.alert($p, "등록된 공인인증서가 아닙니다. 공인인증서 등록하고 사용여부를 확인하세요.");
  } else {
    com.win.alert($p, "공인인증이 정상처리되었습니다.");
    com.sbm.execute($p, sbm_getContMstDtl);
  }
  scwin.isNewDoc = false;
};
scwin.completeContract = function (e) {
  com.win.confirm($p, "계약완료 하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc()) {
        return;
      }
      if (!validateEditAuth) {
        return;
      }
      let valInfo = [{
        id: "contMsgNo",
        mandatory: true
      }, {
        id: "contSts",
        mandatory: true,
        valFunc: function (value) {
          // D : 작성중
          if (["D"].includes(value) || value == "H" && dma_contAuth.get("confirmYn") != "Y") {
            return "계약서상태를 확인하세요.";
          }
        }
      }, {
        id: "contBiz",
        mandatory: true,
        valFunc: function (value) {
          // ZZ : 기타
          if (!["ZZ"].includes(value)) {
            if (dma_contReg.get("contSts") != "C" && dma_contReg.get("docuYn") != "Y") {
              return "계약서상태를 확인하세요.";
            }
          }
        }
      }];
      if (!com.data.validateGroup($p, tbl_contReg, valInfo)) {
        return;
      }
      com.sbm.execute($p, sbm_saveCompleteContMst);
    }
  });
};
scwin.sbm_saveCompleteContMst_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "정상적으로 계약완료 처리되었습니다.");
    com.sbm.execute($p, sbm_getContMstDtl);
    scwin.isNewDoc = false;
  }
};
scwin.cancelContract = function (e) {
  com.win.confirm($p, "계약해지 하시겠습니까? (사업자공인인증 필수사용)", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc()) {
        return;
      }
      if (!validateEditAuth) {
        return;
      }
      let valInfo = [{
        id: "contMsgNo",
        mandatory: true
      }, {
        id: "contSts",
        mandatory: true,
        valFunc: function (value) {
          // A : 작성중
          // B : 경동확인
          // H : 법무팀점검
          if (["A", "E", "G", "F", "Z"].includes(value)) {
            return "계약서상태를 확인하세요." + dma_contReg.get("contMsgNo");
          }
        }
      }];
      if (!com.data.validateGroup($p, tbl_contReg, valInfo)) {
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
        dma_contReg.set("signKdCnclDate", res.certi_dt);
        dma_contReg.set("signkeyCnclKd", res.signerDN);
        com.sbm.execute($p, sbm_saveCancelContMst);
      }).catch(function (error) {
        console.error("인증 처리 중 오류 발생:", error);
        com.win.alert($p, "인증 처리 중 오류가 발생했습니다.");
      });
    }
  });
};
scwin.sbm_saveCancelContMst_submitdone = function (e) {
  if (e.responseJSON.dma_contReg.STATUS == "F") {
    com.win.alert($p, "등록된 공인인증서가 아닙니다. 공인인증서 등록하고 사용여부를 확인하세요.");
  } else {
    com.win.alert($p, "계약해지가 정상처리되었습니다.");
    com.sbm.execute($p, sbm_getContMstDtl);
  }
  scwin.isNewDoc = false;
};

// 연장/담당
scwin.extendContract = function (e) {
  com.win.confirm($p, "자동연장 및 현재담당 수정 하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc()) {
        return;
      }
      if (!validateEditAuth) {
        return;
      }
      let valInfo = [{
        id: "contMsgNo",
        mandatory: true
      }, {
        id: "contCurntPerson",
        mandatory: true
      }];
      if (!com.data.validateGroup($p, tbl_contReg, valInfo)) {
        return;
      }
      com.sbm.execute($p, sbm_saveExtendAndEmpMst);
    }
  });
};
scwin.sbm_saveExtendAndEmpMst_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "정상적으로 처리되었습니다.");
    com.sbm.execute($p, sbm_getContMstDtl);
    scwin.isNewDoc = false;
  }
};
scwin.print = function (e) {
  com.win.confirm($p, "계약서를 출력 하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc()) {
        return;
      }
      if (dma_contReg.get("contSts") != "D") {
        com.win.alert($p, "계약완료 상태 일때만 출력가능합니다.");
        return;
      }
      if (dma_contReg.get("contBiz") == "SD") {
        showOnPopup({
          data: {
            id: 'EC_' + 'SDREPORT',
            ozrParam: {
              'data': dlt_file.getAllJSON(),
              'info': dma_contReg.getJSON()
            }
          }
        });
      } else {
        showOnPopup({
          data: {
            id: 'EC_' + 'ZZREPORT',
            ozrParam: {
              'data': dlt_file.getAllJSON(),
              'info': dma_contReg.getJSON()
            }
          }
        });
      }
    }
  });
};
const showOnPopup = function (option) {
  // SNOP 개발 SSL 반영으로 인해 SRM 운영 OZ Viewer로 사용하기로 협의함(김소형 매니저)_2024.05.13
  // const url = 'http://172.28.52.11:8080/oz80/sample/viewer.jsp';
  const url = 'https://srmozr.kdiwin.com/oz80/sample/viewer.jsp';
  /* const url = globalScope.activeProfile === 'prod'?
          'https://srmozr.kdiwin.com/oz80/sample/viewer.jsp'
          :'http://172.28.52.11:8080/oz80/sample/viewer.jsp';
  */
  return new Promise(resolve => {
    let popWidth = option.width || 600; // 창의 가로 길이
    let popHeight = option.height || 430; // 창의 세로 길이
    let winHeight = document.body.clientHeight; // 현재창의 높이
    let winWidth = document.body.clientWidth; // 현재창의 너비
    let winX = window.screenLeft; // 현재창의 x좌표
    let winY = window.screenTop; // 현재창의 y좌표
    let popX = winX + (winWidth - popWidth) / 2;
    let popY = winY + (winHeight - popHeight) / 2;
    const form = document.createElement('form');
    Object.keys(option.data).forEach(key => {
      const elem = document.createElement('input');
      elem.name = key;
      elem.value = option.data[key] instanceof Object ? JSON.stringify(option.data[key]) : option.data[key];
      form.appendChild(elem);
    });
    const popup = window.open("", "popupForReport", "width=" + popWidth + "px,height=" + popHeight + "px,top=" + popY + ",left=" + popX + ",menubar=no, toolbar=no, location=no, status=no, scrollbars=1");
    form.style.display = 'none';
    form.method = 'post';
    form.action = url;
    form.target = 'popupForReport';
    document.body.appendChild(form);
    form.submit();
    setTimeout(function () {
      form.remove();
    }, 2000);
  });
};
scwin.btn_contPop_onclick = function (e) {
  let url = "/ui/contPop/contInfoPopup.xml";
  let inputJSON = {
    companyNm: ipt_contIdNm.getValue()
  };
  let data = {
    data: inputJSON,
    callbackFn: "scwin.searchContInfoCallBack"
  };
  let options = {
    id: "ContInfoPopup",
    popupName: "계약사(갑) 정보",
    width: 1400,
    height: 630
  };
  com.win.openPopup($p, url, options, data);
};
scwin.searchContInfoCallBack = function (retJSON) {
  dma_contReg.set("contId", retJSON.companyId);
  dma_contReg.set("contIdNm", retJSON.companyNm);
  dma_contReg.set("contAddress", retJSON.companyAddr);
  dma_contReg.set("contBizNo", retJSON.companyBizNo);
  dma_contReg.set("contRep", retJSON.companyRep);
};
scwin.btn_partnerPop_onclick = function (e) {
  let url = "/ui/contPop/partnerInfoPopup.xml";
  let inputJSON = {
    partnerNm: ipt_contPartnerNm.getValue()
  };
  let data = {
    data: inputJSON,
    callbackFn: "scwin.searchPartnerInfoCallBack"
  };
  let options = {
    id: "PartnerInfoPopup",
    popupName: "계약사(을) 정보",
    width: 1400,
    height: 630
  };
  com.win.openPopup($p, url, options, data);
};
scwin.searchPartnerInfoCallBack = function (retJSON) {
  dma_contReg.set("contPartnerId", retJSON.partnerId);
  dma_contReg.set("contPartnerNm", retJSON.partnerNm2);
  dma_contReg.set("contPartnerAddr", retJSON.partnerAddr);
  dma_contReg.set("contPartnerZip", retJSON.partnerZip);
  dma_contReg.set("contPartnerRep", retJSON.partnerRep);
  dma_contReg.set("contPartnerBizNo", retJSON.partnerBizNo);
  dma_contReg.set("contPartnerTel", retJSON.partnerTel);
  dma_contReg.set("contPartnerHp", retJSON.partnerHp);
  dma_contReg.set("contPartnerFax", retJSON.partnerFax);
  dma_contReg.set("contPartnerBizNm", retJSON.partnerBizNm);
};
scwin.btn_empPop_onclick = function (e) {
  let url = "/ui/contPop/empInfoPopup.xml";
  let inputJSON = {
    empNm: ipt_contCurntPersonNm.getValue(),
    type: "single"
  };
  let data = {
    data: inputJSON,
    callbackFn: "scwin.searchContCurntPersonInfoCallBack"
  };
  let options = {
    id: "EmpInfoPopup",
    popupName: "사원 정보",
    width: 680,
    height: 630
  };
  com.win.openPopup($p, url, options, data);
};
scwin.searchContCurntPersonInfoCallBack = function (retJSON) {
  dma_contReg.set("contCurntPerson", retJSON.id);
  dma_contReg.set("contCurntPersonNm", retJSON.name);
  dma_contReg.set("contDept", retJSON.deptCd);
  dma_contReg.set("contDeptNm", retJSON.deptNm);
};

/*  저장 버튼 이벤트  */
scwin.btn_save_onclick = function (e) {
  if (!validateEmptyDoc) {
    return;
  }
  if (!validateEditAuth) {
    return;
  }
  var fileModified = udc_fileMultiUploadBasic.getUpdatedFile();
  if (fileModified.length < 1) {
    com.win.alert($p, "PDF 계약서 첨부파일은 1개이상 등록해야합니다");
    return;
  }
  if (dma_contReg.get("contFromDay") > dma_contReg.get("contToDay")) {
    com.win.alert($p, "계약기간을 잘못 입력하였습니다");
    return;
  }
  let valInfo = [{
    id: "contMsgNo",
    mandatory: true
  }, {
    id: "contBiz",
    mandatory: true
  }, {
    id: "contKind",
    mandatory: true
  }, {
    id: "contSecrty",
    mandatory: true,
    valFunc: function (value) {
      // B: 부서열람
      // C: 개인열람
      if (["C"].includes(value)) {
        // 개인열람일때는 참조부서 삭제
        // TODO: pdw 서브미션 DELETE FROM dbo.T_CONT_REFDEPT WHERE CONT_MSGNO = @inContMsgNo 
      }
    }
  }, {
    id: "contSts",
    mandatory: true,
    valFunc: function (value) {
      if (!["A"].includes(value)) {
        return "계약서상태가 작성중일때만 저장 가능합니다.";
      }
    }
  }, {
    id: "contIdNm",
    mandatory: true
  }, {
    id: "contPartnerNm",
    mandatory: true
  }, {
    id: "contPersonNm",
    mandatory: true
  }, {
    id: "contCurntPersonNm",
    mandatory: true
  }, {
    id: "contSubject",
    mandatory: true
  }, {
    id: "contDay",
    mandatory: true
  }, {
    id: "contFromDay",
    mandatory: true
  }, {
    id: "contToDay",
    mandatory: true
  }];
  if (com.data.validateGroup($p, tbl_contReg, valInfo)) {
    com.win.confirm($p, "저장하시겠습니까?", function (res) {
      if (res.clickValue == true) {
        com.sbm.execute($p, sbm_saveContMst);
      }
    });
  }
  ;
};

/**
 * 파일 업로드 완료 후 호출되는 콜백 함수
 * @param {String} isSuccess 파일 전송 성공 여부 (1개라도 업로드에 실패한 파일이 있으면 false를 반환함)
 */
scwin.udc_fileMultiUploadBasic_onFileUploadDone = function (isSuccess) {
  console.log("isSuccess ==== ", isSuccess);
  com.sbm.execute($p, sbm_getContMstDtl);
};

// 계약서 저장 후 파일저장
scwin.sbm_saveContMst_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    let fileModifiedCount = udc_fileMultiUploadBasic.getUpdatedFile().length;
    if (fileModifiedCount > 0) {
      let dataKey = e.responseJSON.result.contMsgNo;
      udc_fileMultiUploadBasic.startFileUpload(dataKey); // 파일저장	
    }
    scwin.isNewDoc = false;
    scwin.isEditDept = false;
    scwin.isEditEmp = false;
    com.win.alert($p, "정상적으로 저장되었습니다.");
    dma_search.set("contMsgNo", e.responseJSON.result.contMsgNo);
    // com.sbm.execute(sbm_getContMstDtl);
  }
};

// 참조부서 추가
scwin.btn_addDept_onclick = function (e) {
  if (com.util.isEmpty($p, dma_contReg.get("contMsgNo"))) {
    com.win.alert($p, "[새문서] 버튼을 통해 관리번호를 먼저 생성하세요.");
    return;
  }
  if (dma_contReg.get("contSecrty") == "C") {
    com.win.alert($p, "[보안] 개인열람은 참조부서를 입력 할 수 없습니다.");
    return;
  }
  let url = "/ui/contPop/deptInfoPopup.xml";
  let inputJSON = {
    type: "multi"
  };
  let data = {
    data: inputJSON,
    callbackFn: "scwin.searchDeptInfoCallBack"
  };
  let options = {
    id: "DeptInfoPopup",
    popupName: "부서 정보",
    width: 880,
    height: 630
  };
  com.win.openPopup($p, url, options, data);
};
scwin.searchDeptInfoCallBack = function (res) {
  let selectedDepInfoList = res;
  for (var i = 0; i < selectedDepInfoList.length; i++) {
    // 중복데이터 제거
    let matchedData = dlt_dept.getMatchedData('deptCd', selectedDepInfoList[i].deptCd);
    if (matchedData.length === 0) {
      dlt_dept.setRowJSON(dlt_dept.getRowCount(), selectedDepInfoList[i]);
    }
  }
  com.sbm.execute($p, sbm_saveRefDeptList);
};
scwin.btn_deleteDept_onclick = function (e) {
  com.win.confirm($p, "삭제하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc()) {
        // TODO: 상태값에 따른 저장 삭제 필요
        return;
      }
      let checkedDeptList = grd_dept.getCheckedIndex('chkYn');
      if (checkedDeptList.length === 0) {
        com.win.alert($p, "삭제할 데이터가 없습니다.");
      }
      dlt_dept.removeRows(checkedDeptList);
      com.sbm.execute($p, sbm_saveRefDeptList);
    }
  });
};
scwin.sbm_saveRefDeptList_submitdone = function (e) {
  if (e.responseJSON.result.STATUS == "E") {
    com.win.alert($p, e.responseJSON.result.MESSAGE);
    dlt_dept.removeAll();
  } else {
    com.win.alert($p, "참조부서가 저장되었습니다.");
  }
};

// 참조사원 추가
scwin.btn_addEmp_onclick = function (e) {
  if (com.util.isEmpty($p, dma_contReg.get("contMsgNo"))) {
    com.win.alert($p, "[새문서] 버튼을 통해 관리번호를 먼저 생성하세요.");
    return;
  }
  let url = "/ui/contPop/empInfoPopup.xml";
  let inputJSON = {
    type: "multi"
  };
  let data = {
    data: inputJSON,
    callbackFn: "scwin.searchEmpInfoCallBack"
  };
  let options = {
    id: "EmpInfoPopup",
    popupName: "사원 정보",
    width: 880,
    height: 630
  };
  com.win.openPopup($p, url, options, data);
};
scwin.searchEmpInfoCallBack = function (res) {
  let selectedEmpInfoList = res;
  console.log(selectedEmpInfoList);
  for (var i = 0; i < selectedEmpInfoList.length; i++) {
    // 중복데이터 제거
    let matchedData = dlt_emp.getMatchedData('id', selectedEmpInfoList[i].id);
    if (matchedData.length === 0) {
      dlt_emp.setRowJSON(dlt_emp.getRowCount(), selectedEmpInfoList[i]);
    }
  }
  com.sbm.execute($p, sbm_saveRefEmpList);
};
scwin.btn_deleteEmp_onclick = function (e) {
  com.win.confirm($p, "삭제하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (!validateNewDoc()) {
        // TODO: 상태값에 따른 저장 삭제 필요
        return;
      }
      let checkedEmpList = grd_emp.getCheckedIndex('chkYn');
      if (checkedEmpList.length === 0) {
        com.win.alert($p, "삭제할 데이터가 없습니다.");
      }
      dlt_emp.removeRows(checkedEmpList);
      com.sbm.execute($p, sbm_saveRefEmpList);
    }
  });
};
scwin.sbm_saveRefEmpList_submitdone = function (e) {
  if (e.responseJSON.result.STATUS == "E") {
    com.win.alert($p, e.responseJSON.result.MESSAGE);
    dlt_emp.removeAll();
  } else {
    com.win.alert($p, "참조사원이 저장되었습니다.");
  }
};
function validateEmptyDoc() {
  if (com.util.isEmpty($p, dma_contReg.get("contMsgNo"))) {
    com.win.alert($p, "[새문서] 버튼을 통해 관리번호를 먼저 생성하세요.");
    return false;
  }
  return true;
}

// 새문서 체크
function validateNewDoc() {
  if (scwin.isNewDoc) {
    com.win.alert($p, "저장된 계약번호가 아닙니다.");
    return false;
  }
  return true;
}

// 수정권한 체크
function validateEditAuth() {
  com.sbm.execute($p, sbm_getEditAuth);
}
scwin.sbm_getEditAuth_submitdone = function (e) {
  if (dma_contAuth.get("contSts") != "H" && dma_contAuth.get("confirmYn") != "Y") {
    if (dma_contAuth.get("contDept") != gcm.user.deptCd && dma_contAuth.get("contCurntPerson") != gcm.user.memberId && dma_contAuth.get("refDeptSaveYn" != "Y")) {
      com.win.alert($p, "계약서수정 권한이 없습니다.(계약서상태 또는 부서확인)");
      return false;
    }
  }
  return true;
};
scwin.sbx_contSecrty_onviewchange = function (info) {
  if (info.newValue == "C" && dlt_dept.getRowCount() > 0) {
    com.win.alert($p, "[보안] 참조부서가 추가되어 있어 개인열람으로 변경할 수 없습니다.");
    sbx_contSecrty.setValue(info.oldValue);
    return;
  }
};
scwin.dlt_emp_oncelldatachange = function (info) {
  if (info.colID == "delYn") {
    scwin.isEditEmp = true;
  }
};
scwin.dlt_dept_oncelldatachange = function (info) {
  if (info.colID == "delYn") {
    scwin.isEditDept = true;
  }
};

//달력 열기 이외의 영역을 클릭한 경우 달력 닫기
scwin.div_body_onclick = function (e) {
  var obj = e.composedPath()[0];
  udc_fromToCalendar.hideCalendar($(obj).prop("id"));
};
}}}]},{T:1,N:'w2:require',A:{as:'udc_fromToCalendar',type:'page',variableClone:'true',src:'/cm/udc/fromToCalendar.xml'}},{T:1,N:'w2:require',A:{as:'udc_fileMultiUploadBasic',type:'page',variableClone:'true',src:'/cm/udc/fileMultiUploadBasic.xml'}}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'div_body',style:'','ev:onclick':'scwin.div_body_onclick'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'table-head'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'right'},E:[{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_onclick(\'NEW\')',style:'',id:'',type:'button',class:'btn_cm ico-refresh'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'새문서'}]}]},{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_onclick(\'DELETE\')',style:'',id:'',type:'button',class:'btn_cm ico-trash'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'삭제/취소'}]}]},{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_onclick(\'CERT\')',style:'',id:'',type:'button',class:'btn_cm ico-auth'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'공인인증'}]}]},{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_onclick(\'COMPLETE\')',class:'btn_cm ico-regi',id:'',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'계약완료'}]}]},{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_onclick(\'CANCEL\')',style:'',id:'',type:'button',class:'btn_cm ico-end'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'계약해지'}]}]},{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_onclick(\'EXTEND\')',style:'',id:'',type:'button',class:'btn_cm ico-extend'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'연장담당'}]}]},{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.allCopy_onclick',style:'',id:'',type:'button',class:'btn_cm ico-submit'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'일괄복사'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue','ev:onclick':'scwin.btn_save_onclick',id:'',style:'width:80px;',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]},{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_onclick(\'PRINT\')',style:'',id:'',type:'button',class:'btn_cm ico-print'},E:[{T:1,N:'xf:label'}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'tbl_contReg'},E:[{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'관리 번호'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_contMsgNo',class:'',ref:'data:dma_contReg.contMsgNo',mandatory:'true',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'관련문서번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_contNo',class:'',ref:'data:dma_contReg.contNo'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'계약업무'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{submenuSize:'auto',ref:'data:dma_contReg.contBiz',appearance:'minimal',disabledClass:'w2selectbox_disabled',chooseOption:'true',style:'width:100%;',disabled:'false',id:'sbx_contBiz',allOption:'',direction:'auto',chooseOptionLabel:'선택하세요',mandatory:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'계약유형'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{ref:'data:dma_contReg.contKind',submenuSize:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',chooseOption:'true',disabled:'false',style:'width:100%;',allOption:'',id:'sbx_contKind',direction:'auto',chooseOptionLabel:'선택하세요',mandatory:'true'}}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'보안'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{ref:'data:dma_contReg.contSecrty',submenuSize:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',chooseOption:'true',disabled:'false',style:'width:100%;',allOption:'',id:'sbx_contSecrty',direction:'auto',chooseOptionLabel:'선택하세요',mandatory:'true','ev:onviewchange':'scwin.sbx_contSecrty_onviewchange'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'계약상태'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{ref:'data:dma_contReg.contSts',submenuSize:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',chooseOption:'true',disabled:'true',style:'width:100%;',allOption:'',id:'sbx_contSts',direction:'auto',chooseOptionLabel:'-',mandatory:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'만료통보'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{ref:'data:dma_contReg.autoAlarmKind',submenuSize:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',chooseOption:'true',disabled:'false',style:'width:100%;',allOption:'',id:'sbx_contExtd',direction:'auto',chooseOptionLabel:'선택하세요'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'공인인증'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.signKdEmp',style:'width:100%;',id:'ipt_signKdEmp',class:'',readOnly:'true'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'경동'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:group',A:{class:'search-inp',id:'div_contIdNm',style:''},E:[{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contIdNm',class:'',id:'ipt_contIdNm',style:'width:100%;',mandatory:'true','ev:onclick':'scwin.btn_contPop_onclick',placeholder:'경동 조회'}},{T:1,N:'xf:trigger',A:{class:'btn-srch',id:'btn_contPop',style:'',type:'button','ev:onclick':'scwin.btn_contPop_onclick'}}]}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'주소'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contAddress',style:'width:100%;',id:'ipt_contAddress',class:'',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'사업자번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contBizNo',style:'width:100%;',id:'ipt_contBizNo',class:'',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'대표자'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contRep',style:'width:100%;',id:'ipt_contRep',class:'',readOnly:'true'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'협력사'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:group',A:{id:'div_contPartnerNm',class:'search-inp'},E:[{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contPartnerNm',style:'width:100%;',id:'ipt_contPartnerNm',class:'',mandatory:'true','ev:onclick':'scwin.btn_partnerPop_onclick',placeholder:'협력사 조회'}},{T:1,N:'xf:trigger',A:{type:'button',style:'',id:'btn_partnerPop',class:'btn-srch','ev:onclick':'scwin.btn_partnerPop_onclick'}}]}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'사업자번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contPartnerBizNo',style:'width:100%;',id:'ipt_contPartnerBizNo',class:'',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'대표자'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contPartnerRep',style:'width:100%;',id:'ipt_contPartnerRep',class:'',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'전화'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contPartnerTel',style:'width:100%;',id:'ipt_contPartnerTel',class:'',readOnly:'true'}}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'우편번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contPartnerZip',style:'width:100%;',id:'ipt_contPartnerZip',class:'',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'주소'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'2'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contPartnerAddr',style:'width:100%;',id:'ipt_contPartnerAddr',class:'',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'4'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'계약담당'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contPersonNm',style:'width:100%;',id:'ipt_contPersonNm',class:'',mandatory:'true',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'담당부서'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contDeptNm',style:'width:100%;',id:'ipt_contDept',class:'',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'현재담당'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:group',A:{class:'search-inp ENT',id:'div_contCurntPersonNm',style:''},E:[{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contCurntPersonNm',class:'',id:'ipt_contCurntPersonNm',style:'width:100%;',mandatory:'true','ev:onclick':'scwin.btn_empPop_onclick'}},{T:1,N:'xf:trigger',A:{class:'btn-srch',id:'btn_empPop',style:'',type:'button','ev:onclick':'scwin.btn_empPop_onclick'},E:[{T:1,N:'xf:label'}]}]}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'전화'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contDeptTel',style:'width:100%;',id:'ipt_contDeptTel',class:''}}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'계약명'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'7'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.contSubject',style:'width:100%;',id:'ipt_contSubject',class:'',mandatory:'true',placeholder:'100자까지 입력 가능합니다.'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:5px;',id:'',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'작성일자'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'w2:inputCalendar',A:{style:'width:100%;',id:'cal_contDay',calendarValueType:'yearMonthDate',ref:'data:dma_contReg.contDay',mandatory:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'계약기간'}},{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'*',class:'required'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'5'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:group',A:{id:'',class:'flex gap10'},E:[{T:1,N:'w2:udc_fromToCalendar',A:{refStDt:'contFromDay',refDataMap:'dma_contReg',style:'',id:'udc_fromToCalendar',refEdDt:'contToDay',mandatory:'true'}},{T:1,N:'xf:select',A:{ref:'data:dma_contReg.autoRenewYn',appearance:'full',style:'',id:'',renderType:'checkboxgroup',rows:'',selectedindex:'-1',cols:''},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'자동연장여부'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'Y'}]}]}]}]},{T:1,N:'xf:select',A:{ref:'data:dma_contReg.docuYn',appearance:'full',style:'',id:'',renderType:'checkboxgroup',rows:'',selectedindex:'-1',cols:''},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'서면계약'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'Y'}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'비고'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'7'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{ref:'data:dma_contReg.remark',style:'width:60%;',id:'ipt_remark',class:'',placeholder:'1,000자까지 입력 가능합니다.'}}]}]}]}]}]},{T:1,N:'w2:textbox',A:{style:'',id:'',label:'※ 계약기간은 갱신 알람 통지의 기준이 되므로 정확하게 입력하시기 바랍니다.',class:'desc1'}},{T:1,N:'xf:group',A:{id:'',class:'wrap-type2'},E:[{T:1,N:'xf:group',A:{style:'height:400px;',id:'',class:'tab-type2'},E:[{T:1,N:'w2:udc_fileMultiUploadBasic',A:{id:'udc_fileMultiUploadBasic','ev:onFileUploadDone':'scwin.udc_fileMultiUploadBasic_onFileUploadDone'}},{T:1,N:'w2:textbox',A:{style:'',id:'',label:'※ 계약서 PDF 파일 1개이상 첨부 필수',class:'desc1'}},{T:1,N:'w2:textbox',A:{class:'desc1',id:'',label:'※ 인감이 날인된 계약서를 스캐닝한 PDF 파일로 등록하시기 바랍니다. (공인인증을 통하여 체결되는 전자계약서는 제외)',style:'margin-top:5px;'}}]},{T:1,N:'xf:group',A:{style:'',id:'',class:''},E:[{T:1,N:'xf:group',A:{id:'',class:'top'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'table-head'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'left'},E:[{T:1,N:'w2:textbox',A:{style:'',id:'',label:'참조부서',class:'title1'}}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'right'},E:[{T:1,N:'xf:group',A:{id:'',class:'top'},E:[{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_addDept_onclick',style:'',id:'btn_addDept',type:'button',class:'btn_cm ico-plus'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_deleteDept_onclick',style:'',id:'',type:'button',class:'btn_cm ico-trash'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'삭제'}]}]}]}]}]},{T:1,N:'w2:gridView',A:{focusMode:'none',checkAllType:'false',dataList:'data:dlt_dept',style:'height:200px;',id:'grd_dept',visibleRowNum:'3',autoFit:'allColumn',defaultCellHeight:'20',copyType:'native',class:'wq_gvw'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption2',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header2'},E:[{T:1,N:'w2:row',A:{style:'',id:'row3'},E:[{T:1,N:'w2:column',A:{defaultValue:'값',width:'50',inputType:'checkbox',style:'',checkboxLabel:'선택',minWidth:'50',id:'chk',value:'',displayMode:'label',fixColumnWidth:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column5',value:'부서코드',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column4',value:'부서',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody2'},E:[{T:1,N:'w2:row',A:{style:'',id:'row4'},E:[{T:1,N:'w2:column',A:{defaultValue:'값',width:'70',inputType:'checkbox',style:'',checkboxLabel:'선택',id:'chkYn',value:'',displayMode:'label',trueValue:'Y',falseValue:'N',allOption:'true',readOnly:'false'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',readOnly:'true',id:'deptCd',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',readOnly:'true',id:'deptNm',value:'',displayMode:'label'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'bottom'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'table-head'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'left'},E:[{T:1,N:'w2:textbox',A:{style:'',id:'',label:'참조사원',class:'title1'}}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'right'},E:[{T:1,N:'xf:group',A:{id:'',class:'top'},E:[{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_addEmp_onclick',style:'',id:'',type:'button',class:'btn_cm ico-plus'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_deleteEmp_onclick',style:'',id:'',type:'button',class:'btn_cm ico-trash'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'삭제'}]}]}]}]}]},{T:1,N:'w2:gridView',A:{focusMode:'none',checkAllType:'false',dataList:'data:dlt_emp',style:'height:200px;',id:'grd_emp',visibleRowNum:'3',autoFit:'allColumn',defaultCellHeight:'20',copyType:'native',class:'wq_gvw'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption2',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header2'},E:[{T:1,N:'w2:row',A:{style:'',id:'row3'},E:[{T:1,N:'w2:column',A:{defaultValue:'값',width:'50',inputType:'checkbox',style:'',checkboxLabel:'선택',minWidth:'50',id:'chk',value:'',displayMode:'label',fixColumnWidth:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column5',value:'사번',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column4',value:'성명',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column3',value:'부서',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody2'},E:[{T:1,N:'w2:row',A:{style:'',id:'row4'},E:[{T:1,N:'w2:column',A:{defaultValue:'값',width:'70',inputType:'checkbox',style:'',checkboxLabel:'선택',id:'chkYn',value:'',displayMode:'label',trueValue:'Y',falseValue:'N',allOption:'true',readOnly:'false'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',readOnly:'true',id:'id',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',readOnly:'true',id:'name',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',readOnly:'true',id:'deptNm',value:'',displayMode:'label'}}]}]}]}]}]}]}]}]}]}]})