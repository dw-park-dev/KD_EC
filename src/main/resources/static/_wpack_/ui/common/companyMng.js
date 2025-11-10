/*amd /ui/common/companyMng.xml 13146 2b0cb156b34dbad76bb1b108938d9bce2098cff4f0c1b4eb0b40682ddbfc531e */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{id:'dlt_company',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'chk',name:'선택',dataType:'text',ignoreStatus:'true'}},{T:1,N:'w2:column',A:{id:'companyId',name:'회사 ID',dataType:'text'}},{T:1,N:'w2:column',A:{id:'companyNm',name:'회사명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'companyAddr',name:'회사 주소',dataType:'text'}},{T:1,N:'w2:column',A:{id:'companyZip',name:'우편번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'companyRep',name:'대표자명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'companyBizNo',name:'사업자 등록번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'companyBizNm',name:'업태',dataType:'text'}},{T:1,N:'w2:column',A:{id:'companyTel',name:'회사 전화번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'companyFax',name:'회사 팩스번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'useYn',name:'사용 여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'modEmpNo',name:'수정자ID',dataType:'text'}},{T:1,N:'w2:column',A:{id:'delYn',name:'삭제 여부',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'companyId',name:'회사명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'companyNm',name:'회사명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'currentPage',name:'현재페이지',dataType:'text',defaultValue:'1'}},{T:1,N:'w2:key',A:{id:'pageSize',name:'페이지출력개수',dataType:'text',defaultValue:'10'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_totalCnt'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'totalCnt',name:'총개수',dataType:'number'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getCompanyList',ref:'data:json,dma_search',target:'data:json,["dlt_company", "dma_totalCnt"]',action:'/api/common/getCompanyList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getCompanyList_submitdone',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveCompanyList',ref:'data:json,{"action":"modified","id":"dlt_company"}',target:'',action:'/api/common/saveCompanyList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveCompanyList_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.search = true;

/**
 * 초기 스크립트 수행 함수 정의
 * sbm_menuSearchItem은 검색박스에 검색어들을 나열한다.
 */
scwin.onpageload = function () {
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
  com.sbm.execute($p, sbm_getCompanyList);
};
scwin.sbm_getCompanyList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    spn_totalCnt.setValue(dma_totalCnt.get("totalCnt"));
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
  page_list.setCount(finalPageNo);
};
scwin.sbx_pageSize_onviewchange = function (info) {
  scwin.search = true;
  dma_search.set("currentPage", 1);
  dma_search.set("pageSize", info.newValue);
  com.sbm.execute($p, sbm_getCompanyList);
};
scwin.page_list_onchange = function (current, before) {
  dma_search.set("currentPage", current);
  com.sbm.execute($p, sbm_getCompanyList);
};

// 추가 버튼 클릭 이벤트
scwin.btn_add_onclick = function (e) {
  var idx = com.data.insertRow($p, grd_company);
  dlt_company.setCellData(idx, "useYn", 'Y');
  dlt_company.setCellData(idx, "delYn", 'N');
  grd_company.setFocusedCell(idx, "companyId", true);
};

// 취소 버튼 클릭 이벤트
scwin.btn_cancel_onclick = function (e) {
  com.data.undoGridView($p, grd_company);
};

// 저장 버튼 클릭 이벤트
scwin.btn_save_onclick = function (e) {
  if (com.data.isModified($p, dlt_company)) {
    var valInfo = [{
      id: "companyId",
      mandatory: true
    }];
    if (com.data.validateGridView($p, grd_company, valInfo)) {
      com.win.confirm($p, "저장하시겠습니까?", function (res) {
        if (res.clickValue === true) {
          com.sbm.execute($p, sbm_saveCompanyList);
        }
      });
    }
  } else {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00032"));
  }
};
scwin.sbm_saveCompanyList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    scwin.btn_search_onclick();
  }
};
scwin.btn_excel_onclick = function (e) {
  let options = {
    fileName: "회사관리"
  };
  com.data.downloadGridViewExcel($p, grd_company, options);
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox',id:'tbl_search',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox_inner',id:'',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'768',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:200px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'계약회사 명',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:input',A:{class:'',id:'ipt_company',placeholder:'',style:'width:100%;',ref:'data:dma_search.companyNm'}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'',id:'btn_search',style:'',type:'button','ev:onclick':'scwin.btn_search_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'dfbox'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'fr'},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_totalCnt',label:'0',style:'',dataType:'number',displayFormat:'#,###'}},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'건',style:''}},{T:1,N:'xf:trigger',A:{type:'button',style:'',id:'btn_add',class:'btn_cm row_add','ev:onclick':'scwin.btn_add_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm',id:'btn_cancel',style:'',type:'button','ev:onclick':'scwin.btn_cancel_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'취소'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel',id:'btn_excel',style:'',type:'button',disabled:'','ev:onclick':'scwin.btn_excel_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'gvwbox wq_flx type-small',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',class:'wq_gvw',dataList:'data:dlt_company','ev:oncellclick':'scwin.grd_company_oncellclick','ev:oneditkeyup':'',fixedColumnWithHidden:'true',id:'grd_company',ignoreCellClick:'false',rowNumVisible:'true',rowStatusWidth:'',scrollByColumn:'false',style:'height:243px;',useShiftKey:'true',copyType:'native',keepDefaultColumnWidth:'true',autoFitMinWidth:'1024',sortable:'false',defaultCellHeight:'26',rowNumHeaderValue:'No.',oddEvenColorDisplay:'false'},E:[{T:1,N:'w2:header',A:{id:'header1',style:''},E:[{T:1,N:'w2:row',A:{id:'row2',style:''},E:[{T:1,N:'w2:column',A:{width:'150',blockSelect:'false',displayMode:'label',id:'companyId',inputType:'text',value:'회사 ID',dataType:'text'}},{T:1,N:'w2:column',A:{width:'250',blockSelect:'false',displayMode:'label',id:'companyNm',inputType:'text',value:'회사명',dataType:'text'}},{T:1,N:'w2:column',A:{width:'400',blockSelect:'false',displayMode:'label',id:'companyAddr',inputType:'text',value:'회사 주소',dataType:'text'}},{T:1,N:'w2:column',A:{width:'120',blockSelect:'false',displayMode:'label',id:'companyZip',inputType:'text',value:'우편번호',dataType:'text'}},{T:1,N:'w2:column',A:{width:'180',blockSelect:'false',displayMode:'label',id:'companyRep',inputType:'text',value:'대표자명',dataType:'text'}},{T:1,N:'w2:column',A:{width:'180',blockSelect:'false',displayMode:'label',id:'companyBizNo',inputType:'text',value:'사업자 등록번호',dataType:'text'}},{T:1,N:'w2:column',A:{width:'180',blockSelect:'false',displayMode:'label',id:'companyBizNm',inputType:'text',value:'업태',dataType:'text'}},{T:1,N:'w2:column',A:{width:'170',blockSelect:'false',displayMode:'label',id:'companyTel',inputType:'text',value:'회사 전화번호',dataType:'text'}},{T:1,N:'w2:column',A:{width:'170',blockSelect:'false',displayMode:'label',id:'companyFax',inputType:'text',value:'회사 팩스번호',dataType:'text'}},{T:1,N:'w2:column',A:{width:'100',blockSelect:'false',displayMode:'label',id:'useYn',inputType:'text',value:'사용 여부',dataType:'text'}},{T:1,N:'w2:column',A:{width:'150',blockSelect:'false',displayMode:'label',id:'modEmpNo',inputType:'text',value:'수정자 사번',dataType:'text'}},{T:1,N:'w2:column',A:{width:'100',blockSelect:'false',displayMode:'label',id:'delYn',inputType:'text',value:'삭제',dataType:'text'}}]}]},{T:1,N:'w2:gBody',A:{id:'gBody4',style:''},E:[{T:1,N:'w2:row',A:{id:'row5',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',id:'companyId',inputType:'text',width:'171',style:'',ignoreStatus:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'companyNm',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'companyAddr',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'companyZip',inputType:'text',width:'171',style:'',textAlign:'left'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'companyRep',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'companyBizNo',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'companyBizNm',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'companyTel',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'companyFax',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',checkboxLabel:'선택',displayMode:'label',id:'useYn',inputType:'checkbox',removeBorderStyle:'false',style:'',value:'',width:'100',valueType:'other',trueValue:'Y',escapeFormatter:'',falseValue:'N',defaultValue:'N'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'modEmpNo',inputType:'text',width:'171',style:''}},{T:1,N:'w2:column',A:{blockSelect:'false',checkboxLabel:'선택',displayMode:'label',id:'delYn',inputType:'checkbox',removeBorderStyle:'false',style:'',value:'',width:'100',valueType:'other',trueValue:'Y',escapeFormatter:'',falseValue:'N',defaultValue:'N'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'paging',id:'',style:''},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'medium',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled','ev:onviewchange':'scwin.sbx_pageSize_onviewchange',id:'sbx_pageSize',ref:'data:dma_search.pageSize',style:'width:90px;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'10'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'10'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'20'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'20'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'30'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'30'}]}]}]}]},{T:1,N:'w2:pageList',A:{class:'wq_pglist',displayButtonType:'display',displayFormat:'#','ev:onchange':'scwin.page_list_onchange',id:'page_list',pageSize:'10',renderType:'',style:''}}]},{T:1,N:'xf:group',A:{class:'btn-area',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue',id:'btn_save',style:'',type:'button','ev:onclick':'scwin.btn_save_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]}]}]}]}]}]})