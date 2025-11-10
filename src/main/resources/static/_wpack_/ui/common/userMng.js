/*amd /ui/common/userMng.xml 17911 0ba6a76b719e995b2b9d3f5833d9f098c140b3cc4688f5c165f079313c823b29 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{id:'dlt_dept',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'deptCd',name:'부서코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deptNm',name:'부서명',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{id:'dlt_userList',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'chk',name:'선택',dataType:'text',ignoreStatus:'true'}},{T:1,N:'w2:column',A:{id:'id',name:'사번',dataType:'text',ignoreStatus:'true'}},{T:1,N:'w2:column',A:{id:'name',name:'이름',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deptCd',name:'부서 코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deptNm',name:'부서명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'jikgub',name:'직급',dataType:'text'}},{T:1,N:'w2:column',A:{id:'chiefYn',name:'팀장 여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'email',name:'이메일',dataType:'text'}},{T:1,N:'w2:column',A:{id:'tel',name:'전화번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'mobile',name:'휴대전화',dataType:'text'}},{T:1,N:'w2:column',A:{id:'passYn',name:'비밀번호 변경 여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'loginYn',name:'로그인 여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'passwd',name:'비밀번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'secureGrade',name:'보안 등급',dataType:'text'}},{T:1,N:'w2:column',A:{id:'modEmpNo',name:'수정자 사번',dataType:'text'}},{T:1,N:'w2:column',A:{id:'delYn',name:'삭제',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{id:'dlt_delete',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'id',name:'사번',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'name',name:'사용자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'deptNm',name:'부서코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'deptCd',name:'부서코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'currentPage',name:'현재페이지',dataType:'text',defaultValue:'1'}},{T:1,N:'w2:key',A:{id:'pageSize',name:'페이지출력개수',dataType:'text',defaultValue:'10'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_totalCnt'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'totalCnt',name:'총개수',dataType:'number'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list','ev:oncelldatachange':'',id:'dlt_excelUserList',repeatNode:'map',saveRemovedData:'true',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'id',ignoreStatus:'true',name:'사번'}},{T:1,N:'w2:column',A:{dataType:'text',id:'name',name:'이름'}},{T:1,N:'w2:column',A:{dataType:'text',id:'deptCd',name:'부서 코드'}},{T:1,N:'w2:column',A:{dataType:'text',id:'deptNm',name:'부서명'}},{T:1,N:'w2:column',A:{dataType:'text',id:'jikgub',name:'직급'}},{T:1,N:'w2:column',A:{dataType:'text',id:'chiefYn',name:'팀장 여부'}},{T:1,N:'w2:column',A:{dataType:'text',id:'email',name:'이메일'}},{T:1,N:'w2:column',A:{dataType:'text',id:'tel',name:'전화번호'}},{T:1,N:'w2:column',A:{dataType:'text',id:'mobile',name:'휴대전화'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getUserList',ref:'data:json,dma_search',target:'data:json,["dlt_userList", "dma_totalCnt"]',action:'/api/common/getUserList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getUserList_submitdone',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getDeptList',ref:'data:json,dma_search',target:'data:json,dlt_dept',action:'/api/common/getDeptList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getDeptList_submitdone',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveUserList',ref:'data:json,{"action":"modified","id":"dlt_userList"}',target:'',action:'/api/common/saveUserList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveUserList_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getUserListForExcel',ref:'data:json,dma_search',target:'data:json,dlt_excelUserList',action:'/api/common/getUserListForExcel',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getUserListForExcel_submitdone',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.search = true;

/**
 * 초기 스크립트 수행 함수 정의
 * sbm_menuSearchItem은 검색박스에 검색어들을 나열한다.
 */
scwin.onpageload = function () {
  com.sbm.execute($p, sbm_getDeptList);
  com.win.setEnterKeyEvent($p, tbl_search, scwin.btn_search_onclick);
};

/**
 * 화면 초기화 데이터가 모두 로딩되면 발생하는 이벤트
 */
scwin.ondataload = function () {
  scwin.btn_search_onclick();
};

// 조회 버튼 클릭 이벤트
scwin.btn_search_onclick = function () {
  scwin.search = true;
  com.sbm.execute($p, sbm_getUserList);
};
scwin.sbm_getUserList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    spn_totalCnt.setValue(dma_totalCnt.get("totalCnt"));
    if (scwin.search) {
      scwin.setPageList();
      scwin.search = false;
    }
    if (com.num.isNumber($p, dma_search.get("pageSize"))) {
      grd_user.setStartRowNumber(Number(dma_search.get("pageSize")) * (Number(dma_search.get("currentPage")) - 1));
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
  page_list.setCount(finalPageNo);
};
scwin.grd_user_oncellclick = function (row, col, colId) {
  let dataObj = com.util.getGridViewDataList($p, this);
  let rowObject = dataObj.getRowJSON(row);
};

// 추가 버튼 클릭 이벤트
scwin.btn_add_onclick = function (e) {
  var idx = com.data.insertRow($p, grd_user);
  dlt_userList.setCellData(idx, "loginYn", 'Y');
  dlt_userList.setCellData(idx, "delYn", 'N');
  grd_user.setFocusedCell(idx, "id", true);
};

// 취소 버튼 클릭 이벤트
scwin.btn_cancel_onclick = function (e) {
  com.data.undoGridView($p, grd_user);
};

// 저장 버튼 클릭 이벤트
scwin.btn_save_onclick = function (e) {
  if (com.data.isModified($p, dlt_userList)) {
    var valInfo = [{
      id: "id",
      mandatory: true
    }];
    if (com.data.validateGridView($p, grd_user, valInfo)) {
      com.win.confirm($p, "저장하시겠습니까?", function (res) {
        if (res.clickValue === true) {
          com.sbm.execute($p, sbm_saveUserList);
        }
      });
    }
  } else {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00032"));
  }
};
scwin.sbm_saveUserList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    scwin.btn_search_onclick();
  }
};
scwin.sbx_pageSize_onviewchange = function (info) {
  scwin.search = true;
  dma_search.set("currentPage", 1);
  dma_search.set("pageSize", info.newValue);
  com.sbm.execute($p, sbm_getUserList);
};
scwin.page_list_onchange = function (current, before) {
  dma_search.set("currentPage", current);
  com.sbm.execute($p, sbm_getUserList);
};
scwin.btn_excel_onclick = function (e) {
  com.sbm.execute($p, sbm_getUserListForExcel);
};
scwin.sbm_getUserListForExcel_submitdone = function (e) {
  var options = {
    common: {
      fileName: "사용자관리.xlsx",
      showProcess: true,
      autoSizeColumn: true
    },
    excelInfo: [{
      dataListId: "dlt_excelUserList",
      headerColor: "#DBEEF3"
    }]
  };
  com.data.downloadMultipleDataList($p, options);
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox',id:'tbl_search',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox_inner',id:'',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'768',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:200px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:200px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'사용자명',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:input',A:{class:'',id:'ipt_user',placeholder:'',style:'width:100%;',ref:'data:dma_search.name'}}]},{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'부서',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'sbx_codeGroup',ref:'data:dma_search.deptCd',renderType:'native',style:'width:150px;',submenuSize:'auto',chooseOption:'true',chooseOptionLabel:'-선택-'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_dept'},E:[{T:1,N:'xf:label',A:{ref:'deptNm'}},{T:1,N:'xf:value',A:{ref:'deptCd'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'',id:'btn_search',style:'',type:'button','ev:onclick':'scwin.btn_search_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'dfbox'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'fr'},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_totalCnt',label:'0',style:'',dataType:'number',displayFormat:'#,###'}},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'건',style:''}},{T:1,N:'xf:trigger',A:{type:'button',style:'',id:'btn_add',class:'btn_cm row_add','ev:onclick':'scwin.btn_add_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm',id:'btn_cancel',style:'',type:'button','ev:onclick':'scwin.btn_cancel_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'취소'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel',id:'btn_excel',style:'',type:'button',disabled:'','ev:onclick':'scwin.btn_excel_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'gvwbox wq_flx type-small',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',class:'wq_gvw',dataList:'data:dlt_userList','ev:oncellclick':'','ev:oneditkeyup':'',copyType:'native',fixedColumnWithHidden:'true',id:'grd_user',ignoreCellClick:'false',rowNumVisible:'true',rowStatusWidth:'',scrollByColumn:'false',style:'height:243px;',useShiftKey:'true',keepDefaultColumnWidth:'true',autoFitMinWidth:'1024',sortable:'false',defaultCellHeight:'26',rowNumHeaderValue:'No.',oddEvenColorDisplay:'false'},E:[{T:1,N:'w2:header',A:{id:'header1',style:''},E:[{T:1,N:'w2:row',A:{id:'row2',style:''},E:[{T:1,N:'w2:column',A:{width:'150',blockSelect:'false',displayMode:'label',id:'id',inputType:'text',value:'사번',dataType:'text'}},{T:1,N:'w2:column',A:{width:'120',blockSelect:'false',displayMode:'label',id:'name',inputType:'text',value:'이름',dataType:'text',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'150',blockSelect:'false',displayMode:'label',id:'deptCd',inputType:'text',value:'부서 코드',dataType:'text'}},{T:1,N:'w2:column',A:{width:'120',blockSelect:'false',displayMode:'label',id:'deptNm',inputType:'text',value:'부서명',dataType:'text',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'130',blockSelect:'false',displayMode:'label',id:'jikgub',inputType:'text',value:'직급',dataType:'text'}},{T:1,N:'w2:column',A:{width:'150',blockSelect:'false',displayMode:'label',id:'chiefYn',inputType:'text',value:'팀장 여부',dataType:'text'}},{T:1,N:'w2:column',A:{width:'280',blockSelect:'false',displayMode:'label',id:'email',inputType:'text',value:'이메일',dataType:'text',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'170',blockSelect:'false',displayMode:'label',id:'tel',inputType:'text',value:'전화번호',dataType:'text'}},{T:1,N:'w2:column',A:{width:'170',blockSelect:'false',displayMode:'label',id:'mobile',inputType:'text',value:'휴대전화',dataType:'text'}},{T:1,N:'w2:column',A:{width:'170',blockSelect:'false',displayMode:'label',id:'passYn',inputType:'text',value:'비밀번호 변경 여부',dataType:'text'}},{T:1,N:'w2:column',A:{width:'150',blockSelect:'false',displayMode:'label',id:'loginYn',inputType:'text',value:'로그인 여부',dataType:'text'}},{T:1,N:'w2:column',A:{width:'150',blockSelect:'false',displayMode:'label',id:'passwd',inputType:'text',value:'비밀번호',dataType:'text'}},{T:1,N:'w2:column',A:{width:'150',blockSelect:'false',displayMode:'label',id:'secureGrade',inputType:'text',value:'보안 등급',dataType:'text'}},{T:1,N:'w2:column',A:{width:'150',blockSelect:'false',displayMode:'label',id:'modEmpNo',inputType:'text',value:'수정자 사번',dataType:'text'}},{T:1,N:'w2:column',A:{width:'150',blockSelect:'false',displayMode:'label',id:'delYn',inputType:'text',value:'삭제',dataType:'text'}}]}]},{T:1,N:'w2:gBody',A:{id:'gBody4',style:''},E:[{T:1,N:'w2:row',A:{id:'row5',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',id:'id',inputType:'text',width:'171',style:'',ignoreStatus:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'name',inputType:'text',width:'171',style:'',textAlign:'left'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'deptCd',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'deptNm',inputType:'text',width:'171',style:'',textAlign:'left'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'jikgub',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',checkboxLabel:'선택',displayMode:'label',id:'chiefYn',inputType:'checkbox',removeBorderStyle:'false',style:'',value:'',width:'100',valueType:'other',trueValue:'Y',escapeFormatter:'',falseValue:'N',defaultValue:'N'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'email',inputType:'text',width:'171',style:'',textAlign:'left'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'tel',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'mobile',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'passYn',inputType:'text',width:'171',style:'',hidden:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',checkboxLabel:'선택',displayMode:'label',id:'loginYn',inputType:'checkbox',removeBorderStyle:'false',style:'',value:'',width:'100',valueType:'other',trueValue:'Y',escapeFormatter:'',falseValue:'N',defaultValue:'N',hidden:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'passwd',inputType:'text',width:'171',style:'',hidden:'true'}},{T:1,N:'w2:column',A:{width:'99',inputType:'select',style:'',id:'secureGrade',allOption:'',chooseOption:'',ref:'',hidden:'true'},E:[{T:1,N:'w2:choices',E:[{T:1,N:'w2:item',E:[{T:1,N:'w2:label',E:[{T:4,cdata:'일반직원'}]},{T:1,N:'w2:value',E:[{T:4,cdata:'CA01'}]}]},{T:1,N:'w2:item',E:[{T:1,N:'w2:label',E:[{T:4,cdata:'운영자'}]},{T:1,N:'w2:value',E:[{T:4,cdata:'ZZ01'}]}]}]}]},{T:1,N:'w2:column',A:{blockSelect:'false',id:'modEmpNo',inputType:'text',width:'171',style:'',hidden:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'delYn',inputType:'text',width:'171',style:'',hidden:'true'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'paging',id:'',style:''},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'medium',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled','ev:onviewchange':'scwin.sbx_pageSize_onviewchange',id:'sbx_pageSize',ref:'data:dma_search.pageSize',style:'width:90px;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'10'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'10'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'20'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'20'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'30'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'30'}]}]}]}]},{T:1,N:'w2:pageList',A:{class:'wq_pglist',displayButtonType:'display',displayFormat:'#','ev:onchange':'scwin.page_list_onchange',id:'page_list',pageSize:'10',renderType:'',style:''}}]},{T:1,N:'xf:group',A:{class:'btn-area',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue',id:'btn_save',style:'',type:'button','ev:onclick':'scwin.btn_save_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]}]}]}]}]}]})