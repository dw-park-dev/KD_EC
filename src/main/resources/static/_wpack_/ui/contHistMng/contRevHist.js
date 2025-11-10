/*amd /ui/contHistMng/contRevHist.xml 22476 bae957f217897212c1caa96a0eca9af0b10fa8c5a40bec487ccd53925291ebed */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_contHist',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'conStatus',name:'상태',dataType:'text'}},{T:1,N:'w2:column',A:{id:'reqComp',name:'의뢰법인',dataType:'text'}},{T:1,N:'w2:column',A:{id:'reqDept',name:'의뢰부서',dataType:'text'}},{T:1,N:'w2:column',A:{id:'reqName',name:'의뢰자',dataType:'text'}},{T:1,N:'w2:column',A:{id:'reqDate',name:'의뢰일자',dataType:'text'}},{T:1,N:'w2:column',A:{id:'reqDocName',name:'계약서 검토 의뢰서 제목',dataType:'text'}},{T:1,N:'w2:column',A:{id:'reqDocNo',name:'계약서 검토 의뢰서 문서번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'reqDocUrl',name:'의뢰 문서 URL',dataType:'text'}},{T:1,N:'w2:column',A:{id:'conName',name:'계약명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'licenseName',name:'거래처명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'licenseType',name:'사업자구분',dataType:'text'}},{T:1,N:'w2:column',A:{id:'mngName',name:'법무담당자',dataType:'text'}},{T:1,N:'w2:column',A:{id:'mngDate',name:'접수일자',dataType:'date'}},{T:1,N:'w2:column',A:{id:'replyDate',name:'회신일자',dataType:'date'}},{T:1,N:'w2:column',A:{id:'replyDocNo',name:'계약서검토회신서',dataType:'text'}},{T:1,N:'w2:column',A:{id:'replyDocUrl',name:'회신문서 URL',dataType:'text'}},{T:1,N:'w2:column',A:{id:'remark',name:'비고',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_totalCnt'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'totalCnt',name:'총개수',dataType:'number'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_legalEmp',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'id',name:'id',dataType:'text'}},{T:1,N:'w2:column',A:{id:'name',name:'이름',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'contStatus',name:'contStatus',dataType:'text'}},{T:1,N:'w2:key',A:{id:'reqDept',name:'reqDept',dataType:'text'}},{T:1,N:'w2:key',A:{id:'reqName',name:'의뢰자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'mngName',name:'법무담당자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'licenseName',name:'거래처명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'reqFromDate',name:'의뢰시작일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'reqToDate',name:'의뢰종료일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'mngFromDate',name:'접수시작일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'mngToDate',name:'접수종료일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'replyFromDate',name:'접수시작일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'replyToDate',name:'접수종료일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'currentPage',name:'현재페이지',dataType:'text',defaultValue:'1'}},{T:1,N:'w2:key',A:{id:'pageSize',name:'페이지출력개수',dataType:'text',defaultValue:'10'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_excelContHist',repeatNode:'map',saveRemovedData:'true',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'conStatus',name:'상태'}},{T:1,N:'w2:column',A:{dataType:'text',id:'reqComp',name:'의뢰법인'}},{T:1,N:'w2:column',A:{dataType:'text',id:'reqDept',name:'의뢰부서'}},{T:1,N:'w2:column',A:{dataType:'text',id:'reqName',name:'의뢰자'}},{T:1,N:'w2:column',A:{dataType:'text',id:'reqDate',name:'의뢰일자'}},{T:1,N:'w2:column',A:{dataType:'text',id:'reqDocName',name:'계약서 검토 의뢰서 제목'}},{T:1,N:'w2:column',A:{dataType:'text',id:'reqDocNo',name:'계약서 검토 의뢰서 문서번호'}},{T:1,N:'w2:column',A:{dataType:'text',id:'reqDocUrl',name:'의뢰 문서 URL'}},{T:1,N:'w2:column',A:{dataType:'text',id:'conName',name:'계약명'}},{T:1,N:'w2:column',A:{dataType:'text',id:'licenseName',name:'거래처명'}},{T:1,N:'w2:column',A:{dataType:'text',id:'licenseType',name:'사업자구분'}},{T:1,N:'w2:column',A:{dataType:'text',id:'mngName',name:'법무담당자'}},{T:1,N:'w2:column',A:{dataType:'date',id:'mngDate',name:'접수일자'}},{T:1,N:'w2:column',A:{dataType:'date',id:'replyDate',name:'회신일자'}},{T:1,N:'w2:column',A:{dataType:'text',id:'replyDocNo',name:'계약서검토회신서'}},{T:1,N:'w2:column',A:{dataType:'text',id:'replyDocUrl',name:'회신문서 URL'}},{T:1,N:'w2:column',A:{dataType:'text',id:'remark',name:'비고'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getLegalEmpList',ref:'',target:'data:json,["dlt_legalEmp"]',action:'/api/contract/getLegalEmpList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중..','ev:submit':'','ev:submitdone':'scwin.sbm_getLegalEmpList_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getContRevHistList',ref:'data:json,dma_search',target:'data:json,["dlt_contHist", "dma_totalCnt"]',action:'/api/contract/getContRevHistList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중..','ev:submit':'','ev:submitdone':'scwin.sbm_getContRevHistList_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getContRevHistListForExcel',ref:'data:json,dma_search',target:'data:json,dlt_excelContHist',action:'/api/contract/getContRevHistListForExcel',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중..','ev:submit':'','ev:submitdone':'scwin.sbm_getContRevHistListForExcel_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.search = true;
scwin.param = com.data.getParameter($p);
scwin.onpageload = function () {
  dma_search.set("reqFromDate", WebSquare.date.dateAdd(WebSquare.date.getCurrentServerDate("yyyyMMdd"), -365));
  dma_search.set("reqToDate", WebSquare.date.getCurrentServerDate("yyyyMMdd"));
  // dma_search.set("replyFromDate", WebSquare.date.dateAdd(WebSquare.date.getCurrentServerDate("yyyyMMdd"), -365));
  // dma_search.set("replyToDate", WebSquare.date.getCurrentServerDate("yyyyMMdd"));
  // dma_search.set("mngFromDate", WebSquare.date.dateAdd(WebSquare.date.getCurrentServerDate("yyyyMMdd"), -365));
  // dma_search.set("mngToDate", WebSquare.date.getCurrentServerDate("yyyyMMdd"));

  var codeOptions = [{
    "code": "AAGSTA",
    "compID": "sbx_contStatus"
  }];
  com.data.setElecContCommonCode($p, codeOptions);
  com.sbm.execute($p, sbm_getLegalEmpList);
  com.win.setEnterKeyEvent($p, div_emp, scwin.btn_empPop_onclick);
  com.win.setEnterKeyEvent($p, div_dept, scwin.btn_deptPop_onclick);
};

/**
 * 화면 초기화 데이터가 모두 로딩되면 발생하는 이벤트
 */
scwin.ondataload = function () {
  scwin.btn_search_onclick();
};
scwin.btn_search_onclick = function (e) {
  scwin.search = true;
  com.sbm.execute($p, sbm_getContRevHistList);
};
scwin.sbm_getContRevHistList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    spn_totalCnt.setValue(dma_totalCnt.get("totalCnt"));
    if (scwin.search) {
      scwin.setPageList();
      scwin.search = false;
    }
    if (com.num.isNumber($p, dma_search.get("pageSize"))) {
      grd_contHist.setStartRowNumber(Number(dma_search.get("pageSize")) * (Number(dma_search.get("currentPage")) - 1));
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
  com.sbm.execute($p, sbm_getContRevHistList);
};
scwin.page_list_onchange = function (current, before) {
  dma_search.set("currentPage", current);
  com.sbm.execute($p, sbm_getContRevHistList);
};
scwin.btn_empPop_onclick = function (e) {
  let url = "/ui/contPop/empInfoPopup.xml";
  let inputJSON = {
    empNm: ipt_emp.getValue()
  };
  let data = {
    data: inputJSON,
    callbackFn: "scwin.searchEmpInfoCallBack"
  };
  let options = {
    id: "EmpInfoPopup",
    popupName: "사원 정보",
    width: 1400,
    height: 630
  };
  com.win.openPopup($p, url, options, data);
};
scwin.searchEmpInfoCallBack = function (retJSON) {
  dma_search.set("reqName", retJSON.id);
  ipt_emp.setValue(retJSON.id + " " + retJSON.name);
};
scwin.btn_deptPop_onclick = function (e) {
  let url = "/ui/contPop/deptInfoPopup.xml";
  let inputJSON = {
    deptNm: ipt_dept.getValue()
  };
  let data = {
    data: inputJSON,
    callbackFn: "scwin.searchDeptInfoCallBack"
  };
  let options = {
    id: "DeptInfoPopup",
    popupName: "부서 정보",
    width: 600,
    height: 630
  };
  com.win.openPopup($p, url, options, data);
};
scwin.searchDeptInfoCallBack = function (retJSON) {
  dma_search.set("reqDept", retJSON.deptCd);
  ipt_dept.setValue(retJSON.deptCd + " " + retJSON.deptNm);
};
scwin.grd_contHist_oncelldblclick = function (row, col, colId) {
  let rowObject = this.getRowJSON(row);
  let docUrl;
  if (colId == "reqDocNo") {
    docUrl = rowObject.reqDocUrl;
  } else if (colId == "replyDocNo") {
    docUrl = rowObject.replyDocUrl;
  } else {
    return;
  }

  // URL이 존재하는지 확인
  if (docUrl && docUrl.trim() !== "") {
    // 윈도우 팝업으로 URL 열기
    // 팝업 창 옵션 설정
    const popupOptions = "width=1000,height=800,scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no,status=no";

    // 새 창으로 URL 열기
    window.open(docUrl, "_blank", popupOptions);
  } else {
    // URL이 없을 경우 알림
    com.win.alert($p, "문서 URL이 존재하지 않습니다.");
  }
};

//달력 열기 이외의 영역을 클릭한 경우 달력 닫기
scwin.div_body_onclick = function (e) {
  var obj = e.composedPath()[0];
  udc_cal1.hideCalendar($(obj).prop("id"));
  udc_cal2.hideCalendar($(obj).prop("id"));
};
scwin.btn_excel_onclick = function (e) {
  com.sbm.execute($p, sbm_getContRevHistListForExcel);
};
scwin.sbm_getContRevHistListForExcel_submitdone = function (e) {
  var options = {
    common: {
      fileName: "계약서검토이력.xlsx",
      showProcess: true,
      autoSizeColumn: true
    },
    excelInfo: [{
      dataListId: "dlt_excelContHist",
      headerColor: "#DBEEF3"
    }]
  };
  com.data.downloadMultipleDataList($p, options);
};
}}}]},{T:1,N:'w2:require',A:{as:'udc_fromToCalendar',type:'page',variableClone:'true',src:'/cm/udc/fromToCalendar.xml'}}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'div_body',style:'','ev:onclick':'scwin.div_body_onclick'},E:[{T:1,N:'xf:group',A:{class:'shbox',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'',id:'tbl_search',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'900',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:120px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:230px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:120px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:230px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:120px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:230px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:120px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:230px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'상태',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{id:'sbx_contStatus',chooseOption:'true',style:'',submenuSize:'auto',allOption:'',disabled:'false',direction:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',ref:'data:dma_search.contStatus',chooseOptionLabel:'선택하세요.'},E:[{T:1,N:'xf:choices'}]}]},{T:1,N:'xf:group',A:{class:'w2tb_th',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'의뢰부서',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',id:'div_dept',style:'',tagname:'td'},E:[{T:1,N:'xf:group',A:{id:'',class:'search-inp'},E:[{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_dept'}},{T:1,N:'xf:trigger',A:{class:'btn-srch',disabled:'',id:'btn_deptPop',ref:'data:dma_search.contCurntPersonNm',style:'',type:'button','ev:onclick':'scwin.btn_deptPop_onclick'},E:[{T:1,N:'xf:label'}]}]}]},{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'의뢰일자',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'w2:udc_fromToCalendar',A:{id:'udc_cal1',refDataMap:'dma_search',refEdDt:'reqToDate',refStDt:'reqFromDate',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'의뢰자',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',id:'div_emp',style:'',tagname:'td'},E:[{T:1,N:'xf:group',A:{id:'',class:'search-inp'},E:[{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_emp'}},{T:1,N:'xf:trigger',A:{class:'btn-srch',disabled:'',id:'btn_empPop',ref:'data:dma_search.contCurntPersonNm',style:'',type:'button','ev:onclick':'scwin.btn_empPop_onclick'},E:[{T:1,N:'xf:label'}]}]}]}]},{T:1,N:'xf:group',A:{tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',tagname:'th'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:scope',E:[{T:3,text:'row'}]}]},{T:1,N:'w2:textbox',A:{class:'req',id:'',label:' ',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',tagname:'td'},E:[{T:1,N:'w2:attributes'},{T:1,N:'xf:input',A:{class:'','ev:onclick':'',id:'',placeholder:'',ref:'',style:'width:100%;',disabled:'true'}}]},{T:1,N:'xf:group',A:{class:'w2tb_th',tagname:'th'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:scope',E:[{T:3,text:'row'}]}]},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'거래처명',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',id:'',tagname:'td'},E:[{T:1,N:'w2:attributes'},{T:1,N:'xf:input',A:{class:'',id:'bidNo',placeholder:'',ref:'data:dma_search.licenseName',style:'width:100%;'}}]},{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:scope',E:[{T:3,text:'row'}]}]},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'회신일자',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'w2:attributes'},{T:1,N:'w2:udc_fromToCalendar',A:{id:'udc_cal2',refDataMap:'dma_search',refEdDt:'replyToDate',refStDt:'replyFromDate',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_th ',tagname:'th'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:scope',E:[{T:3,text:'row'}]}]},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'법무담당자',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',tagname:'td'},E:[{T:1,N:'w2:attributes'},{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'true',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'',style:'',submenuSize:'auto',ref:'data:dma_search.mngName',chooseOptionLabel:'선택하세요.'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_legalEmp'},E:[{T:1,N:'xf:label',A:{ref:'name'}},{T:1,N:'xf:value',A:{ref:'id'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'w2:attributes'},{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'',id:'btn_search',style:'',type:'button','ev:onclick':'scwin.btn_search_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'dfbox',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'fr',id:'',style:''},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_totalCnt',label:'0',style:'',dataType:'number',displayFormat:'#,###'}},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'건',style:''}},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel',id:'btn_excel',style:'',type:'button',disabled:'','ev:onclick':'scwin.btn_excel_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{id:'',class:'gvwbox wq_flx type-small ',style:'margin-bottom:0;'},E:[{T:1,N:'w2:gridView',A:{rowStatusWidth:'',checkReadOnlyOnCut:'',keepDefaultColumnWidth:'true',adaptive:'',focusMode:'none',filterFocusMode:'',id:'grd_contHist',class:'wq_gvw',captionTitle:'',useCtrlOnMultisort:'true',fixedRow:'0',rowStatusVisible:'false',tooltipDisplay:'true',dataList:'data:dlt_contHist',copyType:'native',style:'min-height:350px;cursor:pointer;',useCtrlKey:'false',fixedRightColumn:'0',autoFitMinWidth:'800',oddEvenColorDisplay:'false',scrollXNative:'true',scrollByColumn:'true',scrollByColumnAdaptive:'true',autoFit:'none',rowNumVisible:'true',rowNumHeaderValue:'번호',readOnly:'true','ev:oncelldblclick':'scwin.grd_contHist_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'80',inputType:'text',style:'',id:'conStatus',value:'상태',displayMode:'label',fixColumnWidth:'true',minWidth:'120'}},{T:1,N:'w2:column',A:{width:'80',inputType:'text',style:'',id:'reqComp',value:'의뢰법인',displayMode:'label',fixColumnWidth:'true',minWidth:'120'}},{T:1,N:'w2:column',A:{width:'120',inputType:'text',style:'',id:'reqDept',value:'의뢰부서',displayMode:'label',fixColumnWidth:'true',minWidth:'180'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'reqName',value:'의뢰자',displayMode:'label',fixColumnWidth:'true',minWidth:'100'}},{T:1,N:'w2:column',A:{width:'90',inputType:'text',style:'',id:'reqDate',value:'의뢰일자',displayMode:'label',fixColumnWidth:'true',minWidth:'100'}},{T:1,N:'w2:column',A:{width:'250',inputType:'text',style:'',id:'reqDocName',value:'계약서 검토 의뢰서 제목',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'200',inputType:'text',style:'',id:'reqDocNo',value:'계약서 검토 의뢰서 문서번호',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'200',inputType:'text',style:'',id:'licenseName',value:'거래처명',displayMode:'label',fixColumnWidth:'true',minWidth:'100'}},{T:1,N:'w2:column',A:{width:'80',inputType:'text',style:'',id:'licenseType',value:'사업자구분',displayMode:'label',fixColumnWidth:'true',minWidth:'100'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'mngName',value:'법무담당자',displayMode:'label',fixColumnWidth:'true',minWidth:'100'}},{T:1,N:'w2:column',A:{width:'90',inputType:'text',style:'',id:'mngDate',value:'접수일자',displayMode:'label',fixColumnWidth:'true',minWidth:'100'}},{T:1,N:'w2:column',A:{width:'90',inputType:'text',style:'',id:'replyDate',value:'검토회신일자',displayMode:'label',fixColumnWidth:'true',minWidth:'100'}},{T:1,N:'w2:column',A:{width:'200',inputType:'text',style:'',id:'replyDocNo',value:'계약서검토회신서',displayMode:'label',fixColumnWidth:'true',minWidth:'100'}},{T:1,N:'w2:column',A:{width:'100',inputType:'text',style:'',id:'remark',value:'비고',displayMode:'label',fixColumnWidth:'true',minWidth:'100'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'conStatus',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'reqComp',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'reqDept',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'reqName',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'reqDate',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'reqDocName',value:'',displayMode:'label',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'reqDocNo',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'licenseName',value:'',displayMode:'label',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'licenseType',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'mngName',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'mngDate',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'replyDate',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'replyDocNo',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'remark',value:'',displayMode:'label'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'paging',id:'',style:''},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'medium',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled','ev:onviewchange':'scwin.sbx_pageSize_onviewchange',id:'sbx_pageSize',ref:'data:dma_search.pageSize',style:'width:90px;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'10'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'10'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'20'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'20'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'30'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'30'}]}]}]}]},{T:1,N:'w2:pageList',A:{class:'wq_pglist',displayButtonType:'display',displayFormat:'#','ev:onchange':'scwin.page_list_onchange',id:'page_list',pageSize:'10',renderType:'',style:''}}]}]}]}]}]})