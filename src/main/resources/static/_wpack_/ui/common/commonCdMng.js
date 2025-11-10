/*amd /ui/common/commonCdMng.xml 25853 f3e85aea1dd2153cd9bb64674a6a178bb70d9a3e9a83cbe159062c483cda720c */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{id:'dlt_codeGrp',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'cdInd',name:'대분류',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cdName',name:'대분류명',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{id:'dlt_commonGrp',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':'','ev:onbeforerowpositionchange':'scwin.dlt_commonGrp_onbeforerowpositionchange'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'bspCd',name:'시스템코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cdInd',name:'대분류',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cdName',name:'대분류명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'querySeq',name:'순서',dataType:'text'}},{T:1,N:'w2:column',A:{id:'rmk',name:'비고',dataType:'text'}},{T:1,N:'w2:column',A:{id:'delYn',name:'삭제',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{id:'dlt_commonCode',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'bspCd',name:'시스템코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cdInd',name:'대분류',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cd',name:'코드1',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cdName',name:'소분류명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'querySeq',name:'순서',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cd2',name:'CD2',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cd2Name',name:'CD2명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cd3',name:'CD3',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cd3Name',name:'CD3명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cd4',name:'CD4',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cd4Name',name:'CD4명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cd5',name:'CD5',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cd5Name',name:'CD5명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cd6',name:'CD6',dataType:'text'}},{T:1,N:'w2:column',A:{id:'cd6Name',name:'CD6명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'rmk',name:'비고',dataType:'text'}},{T:1,N:'w2:column',A:{id:'useYn',name:'사용여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'modEmpNo',name:'모바일번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'delYn',name:'삭제',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'bspCd',name:'타입',dataType:'text'}},{T:1,N:'w2:key',A:{id:'cdInd',name:'name1',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_dtlSearch',style:''},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'bspCd',name:'타입'}},{T:1,N:'w2:key',A:{dataType:'text',id:'cdInd',name:'name1'}}]}]},{T:1,N:'w2:dataList',A:{id:'dlt_menuSearchItem',baseNode:'list',saveRemovedData:'true',repeatNode:'map'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'menuNm',name:'name1',dataType:'text'}},{T:1,N:'w2:column',A:{id:'menuCd',name:'name2',dataType:'text'}},{T:1,N:'w2:column',A:{id:'parentMenuNm',name:'name3',dataType:'text'}},{T:1,N:'w2:column',A:{id:'menuLevel',name:'name4',dataType:'number'}},{T:1,N:'w2:column',A:{id:'parentMenuCd',name:'name5',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list','ev:onremoverow':'scwin.dlt_file_onremoverow',id:'dlt_file',repeatNode:'map',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'chk',name:'선택',dataType:'text',ignoreStatus:'true'}},{T:1,N:'w2:column',A:{id:'FILE_SEQ',name:'파일순번',dataType:'number'}},{T:1,N:'w2:column',A:{id:'DATA_SEQ',name:'데이터순번',dataType:'number'}},{T:1,N:'w2:column',A:{id:'FILE_GRP_SEQ',name:'파일그룹순번',dataType:'number'}},{T:1,N:'w2:column',A:{id:'FILE_STORED_PATH',name:'파일저장경로',dataType:'text'}},{T:1,N:'w2:column',A:{id:'STORED_FILE_NM',name:'저장파일명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'ORIGIN_FILE_NM',name:'원본파일명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'FILE_SIZE',name:'파일크기',dataType:'text'}},{T:1,N:'w2:column',A:{id:'status',name:'파일전송상태',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getCodeGrpList',ref:'data:json,dma_search',target:'data:json,dlt_codeGrp',action:'/api/common/getCodeGrpList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getCodeGrpList_submitdone',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getCommonGroupList',ref:'data:json,dma_search',target:'data:json,dlt_commonGrp',action:'/api/common/getCommonGroupList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getCommonGroupList_submitdone',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getContCommonCodeList',ref:'data:json,dma_dtlSearch',target:'data:json,dlt_commonCode',action:'/api/common/getContCommonCodeList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getContCommonCodeList_submitdone',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveGrp',ref:'data:json,{"action":"modified","id":"dlt_commonGrp"}',target:'',action:'/api/common/saveCommonGrpList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중입니다...','ev:submit':'','ev:submitdone':'scwin.sbm_saveGrp_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveGrpCodeAll',ref:'data:json,[{"id":"dlt_commonGrp","action":"modified"},{"id":"dlt_commonCode","action":"modified"}]',target:'',action:'/api/common/saveCommonGrpAll',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중 입니다...','ev:submit':'','ev:submitdone':'scwin.sbm_saveGrpCodeAll_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){/**
 * 마지막에 선택한 Code Group Row Index
 */
let selectedCodeGrpIdx = 0;

/**
 * 초기 스크립트 수행 함수 정의
 * sbm_menuSearchItem은 검색박스에 검색어들을 나열한다.
 */
scwin.onpageload = function () {
  var codeOptions = [{
    "code": "AACTBD",
    "compID": "sbx_system"
  }];
  com.data.setElecContCommonCode($p, codeOptions);

  // com.win.setEnterKeyEvent(tbl_search, scwin.btn_search_onclick);
};

/**
 * 화면 초기화 데이터가 모두 로딩되면 발생하는 이벤트
 */
scwin.ondataload = function () {
  com.sbm.execute($p, sbm_getCodeGrpList);
  scwin.btn_search_onclick();
};

/**
 * sbx_system 변경 시 코드그룹 조회
 */
scwin.sbx_system_onviewchange = function (info) {
  com.sbm.execute($p, sbm_getCodeGrpList);
};
scwin.btn_search_onclick = function () {
  selectedCodeGrpIdx = 0;
  if (com.data.isModified($p, dlt_commonCode)) {
    com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00049"), function (res) {
      if (res.clickValue === true) {
        com.data.undoAll($p, dlt_commonCode);
        com.sbm.execute($p, sbm_getCommonGroupList);
      }
    });
  } else {
    com.sbm.execute($p, sbm_getCommonGroupList);
  }
};
scwin.sbm_getCommonGroupList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    dlt_commonCode.removeAll();
    spn_grpCnt.setValue(dlt_commonGrp.getRowCount());
  }
};

/**
 * 공통그룹코드의 row 선택시 발생하며 하위 코드리스트에 변경사항 있는 경우에는 저장여부를 묻고, 아닌 경우에는 하위 리스트를 조회한다.
 */
scwin.dlt_commonGrp_onbeforerowpositionchange = function (info) {
  selectedCodeGrpIdx = info.newRowIndex;
  if (com.data.isModified($p, dlt_commonCode)) {
    com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00048") + " " + com.data.getMessage($p, "MSG_CM_00001"), scwin.saveGrpCodeAll);
    return false;
  } else {
    var status_row = dlt_commonGrp.getRowStatus(info.newRowIndex);
    if (status_row == "C") {
      dlt_commonCode.removeAll();
      dlt_commonCode.reform();
      spn_codeCnt.setValue(dlt_commonCode.getRowCount());
    } else {
      var cdInd = dlt_commonGrp.getCellData(info.newRowIndex, "cdInd");
      if (cdInd) {
        dma_dtlSearch.set("bspCd", dma_search.get("bspCd"));
        dma_dtlSearch.set("cdInd", cdInd);
        com.sbm.execute($p, sbm_getContCommonCodeList);
      }
    }
  }
};
scwin.sbm_getContCommonCodeList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    spn_codeCnt.setValue(dlt_commonCode.getRowCount());
  }
};

/**
 * 공통코드 그룹의 추가 버튼 클릭시 하나의 row를 추가한다.
 */
scwin.btn_addGroup_onclick = function () {
  if (com.data.isModified($p, dlt_commonGrp)) {
    com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00050") + " " + com.data.getMessage($p, "MSG_CM_00001"), scwin.saveGrp);
  } else {
    var idx = com.data.insertRow($p, grd_commonGroup);
    dlt_commonGrp.setCellData(idx, "bspCd", dma_search.get("bspCd"));
    dlt_commonGrp.setCellData(idx, "useYn", 'Y');
    dlt_commonGrp.setCellData(idx, "delYn", 'N');
    dlt_commonGrp.setCellData(idx, "querySeq", "0");
    grd_commonGroup.setCellReadOnly(idx, "cdInd", false);
    grd_commonGroup.setFocusedCell(idx, "cdInd", true);
  }
};

/**
 * 코드그룹 취소 버튼 클릭 시 데이타를 이전 상태로 바꾸고 추가된 것들은 삭제한다.
 */
scwin.btn_cancelGrp_onclick = function () {
  com.data.undoGridView($p, grd_commonGroup);
};
scwin.btn_addCode_onclick = function (e) {
  var focusRowIdx = grd_commonGroup.getFocusedRowIndex();
  if (focusRowIdx == -1) {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00014"));
  } else {
    var rowStatus = dlt_commonGrp.getRowStatus(focusRowIdx);
    if (rowStatus == "C") {
      com.win.alert($p, com.data.getMessage($p, "MSG_CM_00015"));
    } else {
      var idx = com.data.insertRow($p, grd_commonCode);
      var cdInd = dlt_commonGrp.getCellData(focusRowIdx, "cdInd");
      dlt_commonCode.setCellData(idx, "bspCd", dma_search.get("bspCd"));
      dlt_commonCode.setCellData(idx, "cdInd", cdInd);
      dlt_commonCode.setCellData(idx, "useYn", 'Y');
      dlt_commonCode.setCellData(idx, "delYn", 'N');
      dlt_commonCode.setCellData(idx, "querySeq", "0");
      grd_commonCode.setCellReadOnly(idx, "cd", false);
      grd_commonCode.setFocusedCell(idx, "cd", true);
    }
  }
};

/**
 * 코드 취소 버튼 클릭 시 수정된 데이타의 상태를 원본으로 돌리고 추가된 데이타는 지운다.
 */
scwin.btn_cancelCode_onclick = function () {
  com.data.undoGridView($p, grd_commonCode);
};
scwin.btn_saveGrp_onclick = function (e) {
  scwin.saveData();
};
scwin.saveData = function () {
  if (com.data.isModified($p, dlt_commonGrp) && com.data.isModified($p, dlt_commonCode)) {
    com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00011") + " " + com.data.getMessage($p, "MSG_CM_00010"), scwin.saveGrpCodeAll);
  } else if (com.data.isModified($p, dlt_commonGrp)) {
    com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00012") + " " + com.data.getMessage($p, "MSG_CM_00010"), scwin.saveGrp);
  } else if (com.data.isModified($p, dlt_commonCode)) {
    com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00013") + " " + com.data.getMessage($p, "MSG_CM_00010"), scwin.saveGrpCodeAll);
  } else {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00005"));
  }
};

/**
 * 공통코드 그룹리스트에서 rowStatus C,U,D,E 상태(Modify)인 것만 저장한다.
 */
scwin.saveGrp = function (res) {
  if (scwin.validateCodeGroup()) {
    if (res.clickValue === true) {
      com.sbm.execute($p, sbm_saveGrp);
    }
  }
};
scwin.sbm_saveGrp_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "저장되었습니다.");
    com.sbm.execute($p, sbm_getCommonGroupList);
  }
};
scwin.saveGrpCodeAll = function (res) {
  if (scwin.validateCode()) {
    if (res.clickValue === true) {
      com.sbm.execute($p, sbm_saveGrpCodeAll);
    }
  }
};
scwin.sbm_saveGrpCodeAll_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "저장되었습니다.");
    com.sbm.execute($p, sbm_getContCommonCodeList);
  }
};

/**
 * 코드 그룹의 필수 입력 정보를 체크한다.
 */
scwin.validateCodeGroup = function () {
  var valInfo = [{
    id: "cdInd",
    mandatory: true
  }, {
    id: "cdName",
    mandatory: true
  }, {
    id: "querySeq",
    mandatory: true
  }];
  return com.data.validateGridView($p, grd_commonGroup, valInfo);
};

/**
 * 코드의 필수 입력 정보를 체크한다.
 */
scwin.validateCode = function () {
  var valInfo = [{
    id: "cdInd",
    mandatory: true
  }, {
    id: "cd",
    mandatory: true
  }, {
    id: "cdName",
    mandatory: true
  }, {
    id: "querySeq",
    mandatory: true
  }];
  return com.data.validateGridView($p, grd_commonCode, valInfo);
};
scwin.btn_excelCommonGroup_onclick = function (e) {
  let options = {
    fileName: "코드그룹"
  };
  com.data.downloadGridViewExcel($p, grd_commonGroup, options);
};
scwin.btn_excelCommonCode_onclick = function (e) {
  let options = {
    fileName: "공통코드"
  };
  com.data.downloadGridViewExcel($p, grd_commonCode, options);
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'w2:wframe',A:{id:'',src:'../../cm/xml/contentHeader.xml',style:'display:none;'}},{T:1,N:'xf:group',A:{class:'shbox',id:'tbl_search',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox_inner',id:'',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'768',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:300px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'widt',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'시스템',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{ref:'data:dma_search.bspCd',submenuSize:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',chooseOption:'',disabled:'false',style:'width:100px;margin-right:10px;',allOption:'',id:'sbx_system',class:'',direction:'auto','ev:onviewchange':'scwin.sbx_system_onviewchange'}},{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'sbx_codeGroup',ref:'data:dma_search.cdInd',renderType:'native',style:'width:150px;',submenuSize:'auto',chooseOption:'true',chooseOptionLabel:'선택하세요'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_codeGrp'},E:[{T:1,N:'xf:label',A:{ref:'cdName'}},{T:1,N:'xf:value',A:{ref:'cdInd'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'','ev:onclick':'scwin.btn_search_onclick',id:'trigger1',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'btn_shbox',id:'',style:''}}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'dfbox'},E:[{T:1,N:'w2:textbox',A:{label:'코드그룹',style:'',id:'',class:'',tagname:'h3'}},{T:1,N:'xf:group',A:{style:'',id:'',class:'fr'},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_grpCnt',label:'0',style:'',dataType:'number',displayFormat:'#,###'}},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'건',style:''}},{T:1,N:'xf:trigger',A:{type:'button',style:'',id:'btn_addGroup',class:'btn_cm row_add','ev:onclick':'scwin.btn_addGroup_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm',id:'btn_cancelGrp',style:'',type:'button','ev:onclick':'scwin.btn_cancelGrp_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'취소'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel',id:'btn_excelCommonGroup',style:'',type:'button',disabled:'','ev:onclick':'scwin.btn_excelCommonGroup_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'gvwbox wq_flx type-small',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',class:'wq_gvw',dataList:'data:dlt_commonGrp','ev:onrowindexchange':'',fixedColumnWithHidden:'true',id:'grd_commonGroup',ignoreCellClick:'false',rowNumVisible:'true',rowStatusWidth:'',scrollByColumn:'false',style:'height:243px;',useShiftKey:'true',copyType:'native',keepDefaultColumnWidth:'true',autoFitMinWidth:'1024',sortable:'false',defaultCellHeight:'26',rowNumHeaderValue:'No.',oddEvenColorDisplay:'false'},E:[{T:1,N:'w2:header',A:{id:'header1',style:''},E:[{T:1,N:'w2:row',A:{id:'row2',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD_IND',inputType:'text',style:'',value:'대분류',width:'79'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CDNAME',inputType:'text',style:'',value:'대분류명',width:'214',class:'req'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_QUERYSEQ',inputType:'text',style:'',value:'순서',width:'113'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_RMK',inputType:'text',style:'',value:'비고',width:'197'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column1',inputType:'text',removeBorderStyle:'false',style:'',value:'삭제',width:'70'}}]}]},{T:1,N:'w2:gBody',A:{id:'gBody4',style:''},E:[{T:1,N:'w2:row',A:{id:'row5',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',id:'cdInd',inputType:'text',width:'171',style:'',readOnly:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cdName',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'querySeq',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'rmk',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',checkboxLabel:'선택',displayMode:'label',id:'delYn',inputType:'checkbox',removeBorderStyle:'false',style:'',value:'',width:'50',valueType:'other',trueValue:'Y',escapeFormatter:'',falseValue:'N',defaultValue:'N'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'dfbox'},E:[{T:1,N:'w2:textbox',A:{label:'코드',style:'',id:'',class:'',tagname:'h3'}},{T:1,N:'xf:group',A:{style:'',id:'',class:'fr'},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_codeCnt',label:'0',style:'',dataType:'number',displayFormat:'#,###'}},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'건',style:''}},{T:1,N:'xf:trigger',A:{type:'button',style:'',id:'btn_addCode',class:'btn_cm row_add','ev:onclick':'scwin.btn_addCode_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm',id:'btn_cancelCode',style:'',type:'button','ev:onclick':'scwin.btn_cancelCode_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'취소'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel',id:'btn_excelCommonCode',style:'',type:'button',disabled:'','ev:onclick':'scwin.btn_excelCommonCode_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'gvwbox wq_flx type-small',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',class:'wq_gvw',dataList:'data:dlt_commonCode','ev:oncellclick':'',copyType:'native','ev:oneditkeyup':'scwin.grd_commonCode_oneditkeyup',fixedColumnWithHidden:'true',id:'grd_commonCode',ignoreCellClick:'false',rowNumVisible:'true',rowStatusWidth:'',scrollByColumn:'false',style:'height:243px;',useShiftKey:'true',keepDefaultColumnWidth:'true',autoFitMinWidth:'1024',sortable:'false',defaultCellHeight:'26',rowNumHeaderValue:'No.',oddEvenColorDisplay:'false'},E:[{T:1,N:'w2:header',A:{id:'header1',style:''},E:[{T:1,N:'w2:row',A:{id:'row2',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD_IND',inputType:'text',style:'',value:'코드1',width:'100',hidden:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD',inputType:'text',style:'',value:'코드1',width:'100'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CDNAME',inputType:'text',style:'',value:'소분류명',width:'150'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_QUERYSEQ',inputType:'text',style:'',value:'순서',width:'100'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD2',inputType:'text',style:'',value:'코드2',width:'100'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD2NAME',inputType:'text',style:'',value:'코드명2',width:'150'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD3',inputType:'text',style:'',value:'코드3',width:'100'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD3NAME',inputType:'text',style:'',value:'코드명3',width:'150'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD4',inputType:'text',style:'',value:'코드4',width:'100'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD4NAME',inputType:'text',style:'',value:'코드명4',width:'150'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD5',inputType:'text',style:'',value:'코드5',width:'100'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD5NAME',inputType:'text',style:'',value:'코드명5',width:'150'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD6',inputType:'text',style:'',value:'코드6',width:'100'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_CD6NAME',inputType:'text',style:'',value:'코드명6',width:'150'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_RMK',inputType:'text',style:'',value:'비고',width:'200'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column1',inputType:'text',removeBorderStyle:'false',style:'',value:'사용여부',width:'100'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'H_MODEMPNO',inputType:'text',style:'',value:'등록자',width:'150'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column2',inputType:'text',removeBorderStyle:'false',style:'',value:'삭제',width:'100'}}]}]},{T:1,N:'w2:gBody',A:{id:'gBody4',style:''},E:[{T:1,N:'w2:row',A:{id:'row5',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',id:'cdInd',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cd',inputType:'text',width:'171',style:'',readOnly:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cdName',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'querySeq',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cd2',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cd2Name',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cd3',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cd3Name',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cd4',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cd4Name',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cd5',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cd5Name',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cd6',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'cd6Name',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'rmk',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',checkboxLabel:'선택',displayMode:'label',id:'useYn',inputType:'checkbox',removeBorderStyle:'false',style:'',value:'',width:'100',valueType:'other',trueValue:'Y',escapeFormatter:'',falseValue:'N',defaultValue:'N'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'modEmpNo',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',checkboxLabel:'선택',displayMode:'label',id:'delYn',inputType:'checkbox',removeBorderStyle:'false',style:'',value:'',width:'100',valueType:'other',trueValue:'Y',escapeFormatter:'',falseValue:'N',defaultValue:'N'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'btn-area',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue',id:'btn_saveGrp',style:'',type:'button','ev:onclick':'scwin.btn_saveGrp_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]}]}]}]}]}]})