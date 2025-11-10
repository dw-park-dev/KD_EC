/*amd /ui/common/accountMng.xml 21685 e14c025d9d5c8a6d08a1f443df59612172c9e7cfab8ffb21df8080b70447bdd5 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{id:'dlt_partnerAccount',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'memberId',name:'아이디',dataType:'text',ignoreStatus:'true'}},{T:1,N:'w2:column',A:{id:'memberNm',name:'사용자명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'phoneNo',name:'휴대전화',dataType:'text'}},{T:1,N:'w2:column',A:{id:'joinStatusCd',name:'계정상태',dataType:'text'}},{T:1,N:'w2:column',A:{id:'lastUpdateBy',name:'수정자사번',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerCd',name:'대리점코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerNm',name:'대리점명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'authorityCd',name:'권한',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{id:'dlt_delete',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'id',name:'사번',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'vkbur',name:'사업장'}},{T:1,N:'w2:key',A:{dataType:'text',id:'kunnrSearchKeyword',name:'대리점명'}},{T:1,N:'w2:key',A:{dataType:'text',id:'kunnr',name:'대리점'}},{T:1,N:'w2:key',A:{id:'authorityCd',name:'권한코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'currentPage',name:'현재페이지',dataType:'text',defaultValue:'1'}},{T:1,N:'w2:key',A:{id:'pageSize',name:'페이지출력개수',dataType:'text',defaultValue:'10'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_kunnrList',repeatNode:'map',saveRemovedData:'true',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'kunnr',name:'대리점코드'}},{T:1,N:'w2:column',A:{dataType:'text',id:'kunnrNm',name:'대리점명'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_vkburList',repeatNode:'map',saveRemovedData:'true',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'vkbur',name:'사업장코드'}},{T:1,N:'w2:column',A:{dataType:'text',id:'vkburNm',name:' 사업장명'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_totalCnt'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'totalCnt',name:'총개수',dataType:'number'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_serviceEngineer'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'engnm',name:'기사명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'callno',name:'전화번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'authorityCd',name:'권한코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'kunnr',name:'대리점코드',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getVkuList',ref:'data:json,dma_search',target:'data:json,["dlt_kunnrList","dlt_vkburList"]',action:'/api/common/getVkuList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getKunnrListByVkbur',ref:'data:json,dma_search',target:'data:json,dlt_kunnrList',action:'/api/common/getKunnrListByVkbur',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getPartnerAccountList',ref:'data:json,dma_search',target:'data:json,["dlt_partnerAccount", "dma_totalCnt"]',action:'/api/system/partner/getPartnerAccountList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getPartnerAccountList_submitdone',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_savePartnerAccountList',ref:'data:json,{"action":"modified","id":"dlt_partnerAccount"}',target:'',action:'/api/system/partner/savePpartnerAccountList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_savePpartnerAccountList_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_checkServiceEngineerDup',ref:'data:json,dma_serviceEngineer',target:'',action:'/api/system/partner/checkServiceEngineerDup',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_checkServiceEngineerDup_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_addServiceEngineer',ref:'data:json,dma_serviceEngineer',target:'',action:'/api/system/partner/addServiceEngineer',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_addServiceEngineer_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveNewPartnerAccount',ref:'',target:'',action:'/api/system/partner/saveNewPartnerAccount',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveNewPartnerAccount_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.search = true;

/**
 * 초기 스크립트 수행 함수 정의
 * sbm_menuSearchItem은 검색박스에 검색어들을 나열한다.
 */
scwin.onpageload = function () {
  // var codeOptions = [{ code: "COM_JOIN_STATUS", compID: "grd_partnerAccount:joinStatusCd" }];
  // com.data.setCommonCode(codeOptions);

  // com.win.setEnterKeyEvent(grp_kunnrSearch, scwin.sbx_vkbur_onviewchange);

  dma_search.set("vkbur", gcm.user.vkbur);
  dma_search.set("kunnr", gcm.user.partnerCd);
  // com.sbm.execute(sbm_getVkuList);

  // // 권한별 버튼 노출	
  var authorities = gcm.user.authorities.split(",");
  var canAddAcc = authorities.some(auth => ["OPS", "PA_NA", "PA_CE", "PA_NE", "A", "TACM", "KAM", "CEM", "G"].includes(auth));
  var canAddSvcAcc = authorities.some(auth => ["OPS", "PA_NA", "PA_CE", "PA_NE", "A", "G"].includes(auth));
  var gridView = grd_partnerAccount;
  var canEdit = authorities.some(auth => ["OPS", "PA_NA", "PA_CE", "PA_NE"].includes(auth));
  gridView.setColumnReadOnly("memberNm", !canEdit);
  gridView.setColumnReadOnly("phoneNo", !canEdit);
};

/**
 * 사업장 셀렉트박스 변경시
 */
scwin.sbx_vkbur_onviewchange = function (info) {
  com.sbm.execute($p, sbm_getKunnrListByVkbur);
};
scwin.grd_partnerAccount_onbeforeedit = function (row, col, value) {
  var columnId = this.getColumnID(col);
  if (columnId === "joinStatusCd") {
    var authorities = gcm.user.authorities.split(",");
    var canJoinStatusEdit = authorities.some(auth => ["OPS", "PA_NA", "PA_CE", "PA_NE", "A", "TACM", "KAM", "CEM", "G"].includes(auth));
    if (!canJoinStatusEdit) return false;
    var realRowIndex = this.getRealRowIndex(row);
    var joinStatusCd = dlt_partnerAccount.getCellData(realRowIndex, "joinStatusCd");
    if (joinStatusCd === "90") {
      return false;
    }
  }
  return true;
};

/**
 * 화면 초기화 데이터가 모두 로딩되면 발생하는 이벤트
 */
scwin.ondataload = function () {
  // scwin.btn_search_onclick();
};

// 조회 버튼 클릭 이벤트
scwin.btn_search_onclick = function () {
  scwin.search = true;
  com.sbm.execute($p, sbm_getPartnerAccountList);
};
scwin.sbm_getPartnerAccountList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    // spn_totalCnt.setValue(dma_totalCnt.get("totalCnt"));
    if (scwin.search) {
      scwin.setPageList();
      scwin.search = false;
    }
  }
};
scwin.setPageList = function () {
  let pageSize = dma_search.get("pageSize");
  let totalCnt = dma_totalCnt.get("totalCnt");
  let finalPageNo = parseInt(totalCnt / pageSize);
  if (totalCnt % pageSize > 0) {
    finalPageNo++;
  }
  console.log("finalPageNo =", finalPageNo);
  page_list.setCount(finalPageNo);
};
scwin.grd_partnerAccount_oncellclick = function (row, col, colId) {
  // let dataObj = com.util.getGridViewDataList(this);
  // let rowObject = dataObj.getRowJSON(row);
};

// 추가 버튼 클릭 이벤트 - 권한, 이름, 전화번호 입력 받음
scwin.btn_add_onclick = function (e) {
  var kunnr = dma_search.get("kunnr");
  if (kunnr != "") {
    var data = {
      data: {
        kunnr: kunnr
      },
      callbackFn: "scwin.newPartnerAccountCreatePop_callback"
    };
    var options = {
      id: "NewPartnerAccountCreatePop",
      popupName: "대리점 로그인 계정 생성",
      modal: true,
      width: 880,
      height: 430
    };
    com.win.openPopup($p, "/ui/system/popup/newPartnerAccountCreatePop.xml", options, data);
  } else {
    com.win.alert($p, "계정을 추가할 대리점을 먼저 선택하시기 바랍니다.");
  }
};

// 대리점 로그인 계정 생성 팝업 콜백
scwin.newPartnerAccountCreatePop_callback = function (newPartnerAccount) {
  // console.log("newPartnerAccount =", newPartnerAccount)

  if (newPartnerAccount.authorityCd != "") {
    // 신규 대리점직원 계정 생성
    var requestData = {
      dma_newPartnerAccount: newPartnerAccount
    };

    // 서브미션에 데이터 설정
    sbm_saveNewPartnerAccount.setRequestData(requestData);
    com.sbm.execute($p, sbm_saveNewPartnerAccount);
  }
};

// 대리점 로그인 계정 생성 후 콜백
scwin.sbm_saveNewPartnerAccount_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    scwin.btn_search_onclick();
    var responseData = e.responseJSON;
    com.win.alert($p, responseData.rsMsg.message);
  }
};

// 서비스기사 추가 버튼 클릭 이벤트
scwin.btn_svcAdd_onclick = function (e) {
  var kunnr = dma_search.get("kunnr");
  if (kunnr != "") {
    var data = {
      data: {
        kunnr: kunnr
      },
      callbackFn: "scwin.serviceEngineerSelect_callback"
    };
    var options = {
      id: "ServiceEngineerSelectPop",
      popupName: "서비스기사 선택",
      modal: true,
      width: 680,
      height: 430
    };
    com.win.openPopup($p, "/ui/system/popup/serviceEngineerSelectPop.xml", options, data);
  } else {
    com.win.alert($p, "계정을 추가할 대리점을 먼저 선택하시기 바랍니다.");
  }
};

// 서비스기사 선택 팝업 콜백 - 중복 체크
scwin.serviceEngineerSelect_callback = function (emp) {
  console.log("emp =", emp);
  if (emp.engnm != "") {
    dma_serviceEngineer.set("engnm", emp.engnm);
    var callno = emp.callno || '';
    dma_serviceEngineer.set("callno", callno.replace(/-/g, ''));
    dma_serviceEngineer.set("kunnr", emp.custcd);
    dma_serviceEngineer.set("authorityCd", emp.authorityCd);
    com.sbm.execute($p, sbm_checkServiceEngineerDup);
  }
};

// 서비스기사 중복 체크 콜백
scwin.sbm_checkServiceEngineerDup_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    // 서비스기사 중복 체크 후 신규 계정 생성
    com.sbm.execute($p, sbm_addServiceEngineer);
  }
};

// 서비스기사 신규 계정 생성 후 콜백
scwin.sbm_addServiceEngineer_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    scwin.btn_search_onclick();
    var responseData = e.responseJSON;
    com.win.alert($p, responseData.rsMsg.message);
  }
};

// 취소 버튼 클릭 이벤트
scwin.btn_cancel_onclick = function (e) {
  com.data.undoGridView($p, grd_partnerAccount);
};

// 저장 버튼 클릭 이벤트
scwin.btn_save_onclick = function (e) {
  if (com.data.isModified($p, dlt_partnerAccount)) {
    var valInfo = [{
      id: "memberNm",
      mandatory: true
    }, {
      id: "phoneNo",
      mandatory: true
    }];
    if (com.data.validateGridView($p, grd_partnerAccount, valInfo)) {
      // 핸드폰 번호 유효성 검사
      var isValidPhone = true;
      var phonePattern = /^01([0|1|6|7|8|9])-?([0-9]{3,4})-?([0-9]{4})$/;
      dlt_partnerAccount.getAllJSON().forEach(function (row, idx) {
        var phoneNo = row.phoneNo;
        // 하이픈 제거
        phoneNo = phoneNo.replace(/-/g, '');
        if (!phonePattern.test(phoneNo)) {
          isValidPhone = false;
          // 해당 셀 선택
          grd_partnerAccount.setFocusedCell(idx, "phoneNo", false);
          return false; // forEach 종료
        }
      });
      if (!isValidPhone) {
        com.win.alert($p, "올바른 핸드폰 번호 형식이 아닙니다.\n예시) 010-1234-5678");
        return;
      }
      com.win.confirm($p, "저장하시겠습니까?", function (res) {
        if (res.clickValue === true) {
          com.sbm.execute($p, sbm_savePartnerAccountList);
        }
      });
    }
  } else {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00032"));
  }
};
scwin.sbm_savePpartnerAccountList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    scwin.btn_search_onclick();
  }
};
scwin.sbx_pageSize_onviewchange = function (info) {
  scwin.search = true;
  dma_search.set("currentPage", 1);
  dma_search.set("pageSize", info.newValue);
  com.sbm.execute($p, sbm_getPartnerAccountList);
};

//페이지 변경시
scwin.page_list_onchange = function (current, before) {
  dma_search.set("currentPage", current);
  com.sbm.execute($p, sbm_getPartnerAccountList);
};

// scwin.btn_excel_onclick = function(e) {
// 	let options = {
// 		fileName : "대리점계정관리"
// 	}
// 	com.data.downloadGridViewExcel(grd_partnerAccount, options);
// };
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'',id:'',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'900',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:200px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:200px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:350px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'사업장',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'',direction:'auto','ev:onblur':'',id:'sbx_vkbur',ref:'data:dma_search.vkbur',style:'',submenuSize:'auto','ev:onviewchange':'scwin.sbx_vkbur_onviewchange'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_vkburList'},E:[{T:1,N:'xf:label',A:{ref:'vkburNm'}},{T:1,N:'xf:value',A:{ref:'vkbur'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th',id:'grp_kunnrSearchLabel'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'대리점명',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td',id:'grp_kunnrSearch'},E:[{T:1,N:'xf:input',A:{style:'',id:'ipt_kunnrSearchKeyword',ref:'data:dma_search.kunnrSearchKeyword'}}]},{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'대리점',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td',id:''},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOptionLabel:'',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled','ev:onviewchange':'scwin.sbx_choiceBox_onviewchange',id:'',ref:'data:dma_search.kunnr',style:'width:100%;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_kunnrList'},E:[{T:1,N:'xf:label',A:{ref:'kunnrNm'}},{T:1,N:'xf:value',A:{ref:'kunnr'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'',id:'btn_search',style:'',type:'button','ev:onclick':'scwin.btn_search_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'dfbox'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'fr'},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_totalCnt',label:'',style:'',dataType:'number',displayFormat:'#,###'}},{T:1,N:'xf:trigger',A:{type:'button',style:'',id:'btn_add',class:'btn_cm row_add','ev:onclick':'scwin.btn_add_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{type:'button',style:'',id:'btn_svcAdd',class:'btn_cm row_add','ev:onclick':'scwin.btn_svcAdd_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'서비스기사 추가'}]}]}]}]},{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'gvwbox wq_flx type-small',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',class:'wq_gvw',dataList:'data:dlt_partnerAccount','ev:oncellclick':'','ev:oneditkeyup':'',fixedColumnWithHidden:'true',id:'grd_partnerAccount',ignoreCellClick:'false',rowNumVisible:'true',rowStatusWidth:'',rowStatusVisible:'true',rowStatusHeaderValue:'상태',scrollByColumn:'false',style:'height:243px;',useShiftKey:'true',keepDefaultColumnWidth:'true',autoFitMinWidth:'1024',sortable:'false',defaultCellHeight:'26',rowNumHeaderValue:'No.',drawType:'native','ev:onbeforeedit':'scwin.grd_partnerAccount_onbeforeedit',editModeEvent:'ondblclick','ev:oncelldblclick':'scwin.grd_partnerAccount_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column23',value:'아이디',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column24',value:'성명',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column26',value:'대리점코드',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column22',value:'대리점명',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column21',value:'휴대전화',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column20',value:'계정상태',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'140',inputType:'text',style:'',id:'column28',value:'권한',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'memberId',value:'',displayMode:'label',readOnly:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'memberNm',value:'',displayMode:'label',readOnly:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'partnerCd',value:'',displayMode:'label',readOnly:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'partnerNm',value:'',displayMode:'label',readOnly:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'phoneNo',value:'',displayMode:'label',readOnly:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'select',style:'',id:'joinStatusCd',value:'',displayMode:'label',readOnly:'false'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'authorityCd',value:'',displayMode:'label',readOnly:'true'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'paging',id:'',style:''},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'medium',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled','ev:onviewchange':'scwin.sbx_pageSize_onviewchange',id:'sbx_pageSize',ref:'data:dma_search.pageSize',style:'width:90px;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'10'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'10'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'20'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'20'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'30'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'30'}]}]}]}]},{T:1,N:'w2:pageList',A:{class:'wq_pglist',displayButtonType:'display',displayFormat:'#','ev:onchange':'scwin.page_list_onchange',id:'page_list',pageSize:'10',renderType:'',style:''}}]},{T:1,N:'xf:group',A:{class:'btn-area',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue',id:'btn_save',style:'',type:'button','ev:onclick':'scwin.btn_save_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]}]}]}]}]}]})