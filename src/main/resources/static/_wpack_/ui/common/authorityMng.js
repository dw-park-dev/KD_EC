/*amd /ui/common/authorityMng.xml 24887 7b4fc1f761eca8dce6a30bd5f13f0bd75ae879565b2df7e51c216b276b4795fa */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'type',name:'유형',dataType:'text'}},{T:1,N:'w2:key',A:{id:'content',name:'내용',dataType:'text'}},{T:1,N:'w2:key',A:{id:'useYn',name:'사용여부',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{id:'dlt_authoritySearchItem',baseNode:'list',saveRemovedData:'true',repeatNode:'map'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'authorityCd',name:'권한코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'authorityNm',name:'권한명',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_authority'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'authorityCd',name:'권한코드',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{id:'dlt_authority',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':'','ev:onbeforerowpositionchange':'scwin.dlt_authority_onbeforerowpositionchange'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'chk',name:'선택',dataType:'text',ignoreStatus:'true'}},{T:1,N:'w2:column',A:{id:'authorityCd',name:'권한코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'authorityNm',name:'권한명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'useYn',name:'사용여부',dataType:'text',defaultValue:''}},{T:1,N:'w2:column',A:{id:'note',name:'비고',dataType:'text'}}]},{T:1,N:'w2:data',A:{use:'false'}}]},{T:1,N:'w2:dataList',A:{id:'dlt_authorityMember',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'chk',name:'선택',dataType:'text',ignoreStatus:'true'}},{T:1,N:'w2:column',A:{id:'authorityCd',name:'권한코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'memberId',name:'사원코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'memberNm',name:'사원명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deptCd',name:'부서코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deptNm',name:'부서명',dataType:'text'}}]}]}]},{T:1,N:'xf:submission',A:{id:'sbm_authoritySearchItem',ref:'',target:'data:json,dlt_authoritySearchItem',action:'/api/system/authority/getAuthoritySearchItem',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_authority',ref:'data:json,dma_search',target:'data:json,dlt_authority',action:'/api/system/authority/getAuthorityList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submitdone':'scwin.sbm_authority_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_authorityMember',ref:'data:json,dma_authority',target:'data:json,dlt_authorityMember',action:'/api/system/authority/getAuthorityMemberList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submitdone':'scwin.sbm_authorityMember_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveAuthorityMember',ref:'data:json,[{"id":"dlt_authorityMember","action":"modified"}]',target:'',action:'/api/system/authority/saveAuthorityMember',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_saveAuthorityMember_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveAuthAll',ref:'data:json,[{"action":"modified","id":"dlt_authority"},{"action":"modified","id":"dlt_authorityMember"}]',target:'',action:'/api/system/authority/saveAuthorityAll',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveAuthAll_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveAuthority',ref:'data:json,{"action":"modified","id":"dlt_authority"}',target:'',action:'/api/system/authority/saveAuthority',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_saveAuthority_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){/**
 * 화면 내 전역 변수 선언
 */
scwin.selectedAuthorityRowIdx = 0;

/**
 * 초기 스크립트 수행 함수 정의
 */
scwin.onpageload = function () {
  com.sbm.execute($p, sbm_authoritySearchItem);
  com.win.setEnterKeyEvent($p, tbl_search, scwin.btn_search_onclick);
  com.util.setGridViewDelCheckBox($p, [grd_authority, grd_authorityMember]);
  com.data.setChangeCheckedDc($p, [dlt_authority, dlt_authorityMember]);
};

/**
 * 화면 초기화 데이터가 모두 로딩되면 발생하는 이벤트
 */
scwin.ondataload = function () {
  scwin.btn_search_onclick();
};

/**
 * 검색항목(selectBox)의 내용이 변경되었을 때 실행된다 
 */
scwin.sbx_choiceBox_onviewchange = function (info) {
  if (info.newValue == "AUTHORITY_CD") {
    acb_autoChoiceBox.setNodeSet("data:dlt_authoritySearchItem", "authorityCd", "authorityCd");
  } else if (info.newValue == "AUTHORITY_NM") {
    acb_autoChoiceBox.setNodeSet("data:dlt_authoritySearchItem", "authorityNm", "authorityNm");
  }
};

/**
 * 권한조회 버튼 클릭시 발생하며, 조건에 따른 권한리스트를 조회한다.
 */
scwin.btn_search_onclick = function () {
  dma_search.set("content", acb_autoChoiceBox.getValue());
  scwin.selectedAuthorityRowIdx = 0;
  if (com.data.isModified($p, dlt_authorityMember)) {
    com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00049"), function (res) {
      if (res.clickValue === true) {
        com.data.undoAll($p, dlt_authorityMember);
        com.sbm.execute($p, sbm_authority);
      }
    });
  } else {
    com.sbm.execute($p, sbm_authority);
  }
};

/**
 * sbm_authority submitdone 이벤트로 조회해온 건수를 셋팅한다.
 */
scwin.sbm_authority_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    spn_authorityCnt.setValue(dlt_authority.getRowCount());
    dlt_authorityMember.removeAll();
    spn_authorityMemberCnt.setValue("0");
    grd_authority.setFocusedCell(scwin.selectedAuthorityRowIdx, "AUTHORITY_NM");
  }
};

/**
 * 권한 리스트의 row를 추가한다.
 */
scwin.btn_addAuth_onclick = function () {
  if (com.data.isModified($p, dlt_authorityMember)) {
    com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00050") + " " + com.data.getMessage($p, "MSG_CM_00001"), scwin.saveAuthMember);
  } else {
    let idx = com.data.insertRow($p, grd_authority);
    dlt_authority.setCellData(idx, "useYn", 'Y');
    grd_authority.setReadOnly("cell", idx, "authorityCd", false);
    grd_authority.setFocusedCell(idx, "authorityCd", true);
  }
};

/**
 * 권한 리스트에서 취소 버튼클릭시 데이타를 이전 상태로 바꾸고 추가된 것들은 삭제한다.
 */
scwin.btn_cancelAuth_onclick = function () {
  com.data.undoGridView($p, grd_authority);
};

/**
 * 권한 리스트에서 선택된 항목을 삭제 상태로 변경한다. ( rowStauts : D )
 */
scwin.btn_delAuth_onclick = function () {
  if (grd_authorityMember.getAllVisibleData() == "") {
    dlt_authority.deleteRows(grd_authority.getCheckedIndex("chk"));
  } else {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00016"));
  }
};

/**
 * 권한 리스트의 row 인덱스 위치가 바뀔때 마다 실행되며 권한에 해당하는 멤버 목록을 가져온다.
 */
scwin.dlt_authority_onbeforerowpositionchange = function (info) {
  scwin.selectedAuthorityRowIdx = info.newRowIndex;
  if (com.data.isModified($p, dlt_authorityMember)) {
    com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00048") + " " + com.data.getMessage($p, "MSG_CM_00001"), scwin.saveAuthMember);
    return false;
  } else {
    let status_row = dlt_authority.getRowStatus(info.newRowIndex);
    if (status_row == "C") {
      dlt_authorityMember.removeAll();
      dlt_authorityMember.reform();
      spn_authorityMemberCnt.setValue(grd_authorityMember.getTotalRow());
    } else {
      let authorityCd = dlt_authority.getCellData(info.newRowIndex, "authorityCd");
      if (authorityCd) {
        dma_authority.set("authorityCd", authorityCd);
        com.sbm.execute($p, sbm_authorityMember);
      }
    }
  }
};

/**
 * 권한별 등록사원 조회의 콜백메소드
 */
scwin.sbm_authorityMember_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    spn_authorityMemberCnt.setValue(grd_authorityMember.getTotalRow());
  }
};

/**
 * 권한등록사원 리스트에서 추가 버튼클릭시 수행되며, 사원등록 페이지를 layer popup으로 표현해준다.
 */
scwin.btn_addAuthMemebr_onclick = function () {
  let focusRowIdx = scwin.selectedAuthorityRowIdx;
  if (focusRowIdx == -1) {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00017"));
  } else {
    let rowStatus = dlt_authority.getRowStatus(focusRowIdx);
    if (rowStatus == "C") {
      com.win.alert($p, com.data.getMessage($p, "MSG_CM_00018"));
    } else {
      if (dma_authority.get("authorityCd") != "") {
        let inputJSON = {
          type: "multi"
        };
        let data = {
          data: inputJSON,
          callbackFn: "scwin.insertMember"
        };
        let options = {
          id: "AuthorityMemberPop",
          popupName: "직원 조회",
          modal: true,
          width: 700,
          height: 450
        };
        com.win.openPopup($p, "/ui/contPop/empInfoPopup.xml", options, data);
      } else {
        com.win.alert($p, '권한을 선택해주세요.');
      }
    }
  }
};

/**
 * 팝업창에 선택된 사원 정보를 DataList( dlt_authorityMember )에 추가시킨다.
 */
scwin.insertMember = function (obj) {
  let dLength = obj.length;
  for (i = 0; i < dLength; i++) {
    let data = dlt_authorityMember.getMatchedIndex("memberId", obj[i].id, true);
    if (data.length == 0) {
      obj[i].chk = "0";
      let idx = com.data.insertRow($p, grd_authorityMember);
      dlt_authorityMember.setRowJSON(idx, obj[i], true);
      dlt_authorityMember.setCellData(idx, 'memberId', obj[i].id);
      dlt_authorityMember.setCellData(idx, 'memberNm', obj[i].name);
      dlt_authorityMember.setCellData(idx, 'authorityCd', dma_authority.get("authorityCd"));
    }
  }
};

/**
 * 권한 등록 사원 리스트에서 취소 버튼클릭시 데이타를 이전 상태로 바꾸고 추가된 것들은 삭제한다.
 */
scwin.btn_cancelAuthMember_onclick = function () {
  com.data.undoGridView($p, grd_authorityMember);
};

/**
 * 권한의 입력, 수정, 삭제한다.
 */
scwin.btn_saveAuth_onclick = function () {
  if (com.data.isModified($p, dlt_authority) && com.data.isModified($p, dlt_authorityMember)) {
    com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00019") + " " + com.data.getMessage($p, "MSG_CM_00010"), scwin.saveAuthAll);
  } else if (com.data.isModified($p, dlt_authority)) {
    com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00020") + " " + com.data.getMessage($p, "MSG_CM_00010"), scwin.saveAuth);
  } else if (com.data.isModified($p, dlt_authorityMember)) {
    com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00021") + " " + com.data.getMessage($p, "MSG_CM_00010"), scwin.saveAuthMember);
  } else {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00005"));
  }
};

/**
 * 권한 리스트 및 권한별 등록사원리스트에서 rowStatus C,U,D,E 상태(Modify)인것만 저장한다.
 */
scwin.saveAuthAll = function (res) {
  let valAuthInfo = [{
    id: "authorityCd ",
    mandatory: true
  }, {
    id: "authorityNm",
    mandatory: true
  }];
  let valMemInfo = [{
    id: "memberId",
    mandatory: true
  }, {
    id: "memberNm",
    mandatory: true
  }];
  if (com.data.validateGridView($p, grd_authority, valAuthInfo) && com.data.validateGridView($p, grd_authorityMember, valMemInfo)) {
    if (res.clickValue === true) {
      com.sbm.execute($p, sbm_saveAuthAll);
    }
  }
};

/**
 * 권한 리스트에서 rowStatus C,U,D,E 상태(Modify)인것만 저장한다.
 */
scwin.saveAuth = function (res) {
  let valAuthInfo = [{
    id: "authorityCd",
    mandatory: true
  }, {
    id: "authorityNm",
    mandatory: true
  }];
  if (com.data.validateGridView($p, grd_authority, valAuthInfo)) {
    if (res.clickValue === true) {
      com.sbm.execute($p, sbm_saveAuthority);
    }
  }
};

/**
 * 권한별 등록사원리스트에서 rowStatus C,U,D,E 상태(Modify)인것만 저장한다.
 */
scwin.saveAuthMember = function (res) {
  let valMemInfo = [{
    id: "memberId",
    mandatory: true
  }, {
    id: "memberNm",
    mandatory: true
  }];
  if (com.data.validateGridView($p, grd_authorityMember, valMemInfo)) {
    if (res.clickValue === true) {
      com.sbm.execute($p, sbm_saveAuthorityMember);
    }
  }
};
scwin.btn_excelAuth_onclick = function () {
  let options = {
    fileName: "권한관리"
  };
  com.data.downloadGridViewExcel($p, grd_authority, options);
};
scwin.btn_excelAuthMember_onclick = function () {
  let options = {
    fileName: "권한별 등록아이디"
  };
  com.data.downloadGridViewExcel($p, grd_authorityMember, options);
};
scwin.sbm_saveAuthAll_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, '저장되었습니다.');
    dlt_authorityMember.undoAll();
    scwin.btn_search_onclick();
  }
};
scwin.sbm_saveAuthority_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    scwin.btn_search_onclick();
  }
};
scwin.sbm_saveAuthorityMember_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    dma_authority.set("authorityCd", dlt_authority.getCellData(grd_authority.getFocusedRowIndex(), "authorityCd"));
    com.sbm.execute($p, sbm_authorityMember);
  }
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox_inner',id:'tbl_search',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'900',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'검색항목',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{ref:'data:dma_search.type',submenuSize:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',chooseOption:'',disabled:'false',style:'width:100px;',allOption:'',id:'sbx_choiceBox',class:'',direction:'auto','ev:onviewchange':'scwin.sbx_choiceBox_onviewchange',refreshSelectedIndex:''},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'권한명'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'AUTHORITY_NM'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'권한코드'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'AUTHORITY_CD'}]}]}]}]},{T:1,N:'w2:autoComplete',A:{allOption:'true',appearance:'minimal',chooseOption:'',class:'',direction:'auto',textAlign:'left',disabled:'false',disabledClass:'w2selectbox_disabled',id:'acb_autoChoiceBox',ref:'',style:'width:150px;',submenuSize:'auto',keyInputRef:'',search:'start',chooseOptionLabel:'',noResult:'useData'},E:[{T:1,N:'w2:choices',E:[{T:1,N:'w2:itemset',A:{nodeset:'data:dlt_authoritySearchItem'},E:[{T:1,N:'w2:label',A:{ref:'authorityNm'}},{T:1,N:'w2:value',A:{ref:'authorityNm'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'w2tb_th',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'사용여부',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td',id:''},E:[{T:1,N:'xf:select1',A:{appearance:'full',cols:'',disabled:'',id:'',ref:'data:dma_search.useYn',renderType:'radiogroup',rows:'1',selectedIndex:'0',style:'',tabIndex:''},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'전체'}]},{T:1,N:'xf:value'}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'사용'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'Y'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'미사용'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'N'}]}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'btn_shbox',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'',id:'btn_search',style:'',type:'button','ev:onclick':'scwin.btn_search_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'dfbox'},E:[{T:1,N:'w2:textbox',A:{label:'권한',style:'',id:'',class:'',tagname:'h3'}},{T:1,N:'xf:group',A:{style:'',id:'',class:'fr'},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_authorityCnt',label:'0',style:''}},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'건',style:''}},{T:1,N:'xf:trigger',A:{type:'button',style:'',id:'btn_addAuth',class:'btn_cm row_add','ev:onclick':'scwin.btn_addAuth_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ','ev:onclick':'scwin.btn_delAuth_onclick',id:'btn_delAuth',style:'display:none;',type:'button',title:''},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'삭제'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm',id:'btn_cancelAuth',style:'',type:'button','ev:onclick':'scwin.btn_cancelAuth_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'취소'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel',id:'btn_excelAuth',style:'',type:'button','ev:onclick':'scwin.btn_excelAuth_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'gvwbox wq_flx type-small',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',captionTitle:'',checkReadOnlyOnCut:'',class:'wq_gvw',dataList:'data:dlt_authority',id:'grd_authority',rowStatusWidth:'',style:'height:243px;',rowStatusVisible:'true',rowStatusHeaderValue:'상태',keepDefaultColumnWidth:'true',captionAuto:'',autoFitMinWidth:'900',scrollByColumn:'true'},E:[{T:1,N:'w2:caption',A:{id:'caption1',style:'',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{id:'header1',style:''},E:[{T:1,N:'w2:row',A:{id:'row1',style:''},E:[{T:1,N:'w2:column',A:{removeBorderStyle:'false',width:'50',inputType:'checkbox',style:'height:26px;',id:'chk',value:'',blockSelect:'false',displayMode:'label',checkboxLabel:'선택',fixColumnWidth:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column18',inputType:'text',removeBorderStyle:'false',style:'',value:'권한코드',width:'90',class:'req'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column17',inputType:'text',removeBorderStyle:'false',style:'',value:'권한명',width:'150',class:'req'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column15',inputType:'text',removeBorderStyle:'false',style:'',value:'사용여부',width:'70'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column14',inputType:'text',removeBorderStyle:'false',style:'',value:'비고',width:'362'}}]}]},{T:1,N:'w2:gBody',A:{id:'gBody1',style:''},E:[{T:1,N:'w2:row',A:{id:'row2',style:''},E:[{T:1,N:'w2:column',A:{removeBorderStyle:'false',width:'70',inputType:'checkbox',style:'height:26px;',id:'chk',value:'',blockSelect:'false',displayMode:'label',checkboxLabel:'선택'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'authorityCd',inputType:'text',removeBorderStyle:'false',style:'',value:'',width:'90',readOnly:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'authorityNm',inputType:'text',removeBorderStyle:'false',style:'',value:'',width:'150',textAlign:'left'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'useYn',inputType:'checkbox',removeBorderStyle:'false',style:'',value:'',width:'70',checkboxLabel:'선택',defaultValue:'',trueValue:'Y',falseValue:'N',validator:'',valueType:'other'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'note',inputType:'text',removeBorderStyle:'false',style:'',value:'',width:'182',textAlign:'left'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'dfbox',id:'',style:''},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'권한별 등록아이디',style:'',tagname:'h3'}},{T:1,N:'xf:group',A:{class:'fr',id:'',style:''},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_authorityMemberCnt',label:'0',style:'',dataType:'number',displayFormat:'#,###'}},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'건',style:''}},{T:1,N:'xf:trigger',A:{class:'btn_cm row_add',id:'btn_addAuthMemebr',style:'',type:'button','ev:onclick':'scwin.btn_addAuthMemebr_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm',id:'btn_cancelAuthMember',style:'',type:'button','ev:onclick':'scwin.btn_cancelAuthMember_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'취소'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel',id:'btn_excelAuthMember',style:'',type:'button','ev:onclick':'scwin.btn_excelAuthMember_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'gvwbox wq_flx type-small',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',captionTitle:'',checkReadOnlyOnCut:'',class:'wq_gvw',dataList:'data:dlt_authorityMember',id:'grd_authorityMember',rowStatusHeaderValue:'상태',rowStatusVisible:'true',rowStatusWidth:'',scrollByColumnAdaptive:'false',style:'height:243px;',keepDefaultColumnWidth:'true',disabledScrollHidden:'',autoFitMinWidth:'900',scrollByColumn:'true'},E:[{T:1,N:'w2:caption',A:{id:'caption1',style:'',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{id:'header1',style:''},E:[{T:1,N:'w2:row',A:{id:'row1',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',checkboxLabel:'선택',displayMode:'label',fixColumnWidth:'true',id:'chk',inputType:'checkbox',removeBorderStyle:'false',style:'height:26px;',value:'',width:'50'}},{T:1,N:'w2:column',A:{blockSelect:'false',class:'req',displayMode:'label',id:'column18',inputType:'text',removeBorderStyle:'false',style:'height:26px;',value:'아이디',width:'106'}},{T:1,N:'w2:column',A:{blockSelect:'false',class:'req',displayMode:'label',id:'column17',inputType:'text',removeBorderStyle:'false',style:'height:26px;',value:'이름',width:'152'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column16',inputType:'text',removeBorderStyle:'false',style:'height:26px;',value:'조직',width:'150'}}]}]},{T:1,N:'w2:gBody',A:{id:'gBody1',style:''},E:[{T:1,N:'w2:row',A:{id:'row2',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'chk',inputType:'checkbox',removeBorderStyle:'false',style:'height:26px;',value:'',width:'70',checkboxLabel:'선택'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'memberId',inputType:'text',removeBorderStyle:'false',style:'',value:'',width:'106',readOnly:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'memberNm',inputType:'text',removeBorderStyle:'false',style:'',value:'',width:'152',readOnly:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'deptNm',inputType:'text',removeBorderStyle:'false',style:'',value:'',width:'90',readOnly:'true',textAlign:'left'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'btnbox',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'btn-area',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue',id:'btn_saveAuth',style:'',type:'button','ev:onclick':'scwin.btn_saveAuth_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]}]}]}]}]}]}]})