/*amd /ui/common/noiceRetv.xml 12137 2d291852aa9857087f53588fc8d7db7af60f15912777ca5f41abf54efa8609f6 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_notice',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'boardIdx',name:'idx',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardType',name:'공지유형',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardTypeNm',name:'공지유형',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardTitle',name:'제목',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardContent',name:'내용',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardWriter',name:'작성자',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardRegDate',name:'등록일',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardModDate',name:'수정일',dataType:'text'}},{T:1,N:'w2:column',A:{id:'fileCnt',name:'첨부파일',dataType:'text'}},{T:1,N:'w2:column',A:{id:'fileYn',name:'첨부파일',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'boardIdx',name:'idx',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardType',name:'공지유형',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardFromDate',name:'등록일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardRegDate',name:'등록일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'currentPage',name:'현재페이지',dataType:'text',defaultValue:'1'}},{T:1,N:'w2:key',A:{id:'pageSize',name:'페이지출력개수',dataType:'text',defaultValue:'10'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_totalCnt'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'totalCnt',name:'총개수',dataType:'number'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_excelNotice',repeatNode:'map',saveRemovedData:'true',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'boardTypeNm',name:'공지유형'}},{T:1,N:'w2:column',A:{dataType:'text',id:'boardTitle',name:'제목'}},{T:1,N:'w2:column',A:{dataType:'text',id:'boardRegDate',name:'등록일'}},{T:1,N:'w2:column',A:{dataType:'text',id:'fileYn',name:'첨부파일'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getNoticeList',ref:'data:json,dma_search',target:'data:json,["dlt_notice", "dma_totalCnt"]',action:'/api/common/getNoticeList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getNoticeList_submitdone',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getNoticeListForExcel',ref:'data:json,dma_search',target:'data:json,dlt_excelNotice',action:'/api/common/getNoticeListForExcel',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getNoticeListForExcel_submitdone',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.search = true;

/**
 * 초기 스크립트 수행 함수 정의
 * sbm_menuSearchItem은 검색박스에 검색어들을 나열한다.
 */
scwin.onpageload = function () {
  dma_search.set("boardFromDate", WebSquare.date.dateAdd(WebSquare.date.getCurrentServerDate("yyyyMMdd"), -365));
  dma_search.set("boardRegDate", WebSquare.date.getCurrentServerDate("yyyyMMdd"));
  var codeOptions = [{
    "code": "AACTBD",
    "compID": "sbx_system"
  }];
  com.data.setElecContCommonCode($p, codeOptions);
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
  com.sbm.execute($p, sbm_getNoticeList);
};
scwin.sbm_getNoticeList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    spn_totalCnt.setValue(dma_totalCnt.get("totalCnt"));
    if (scwin.search) {
      scwin.setPageList();
      scwin.search = false;
    }
  }
};
scwin.grd_notice_oncellclick = function (row, col, colId) {
  let rowObject = this.getRowJSON(row);
  var data = {
    data: rowObject,
    callbackFn: "scwin.noticeDtlCallback"
  };
  let url = "/ui/common/noticeDtl.xml";
  let options = {
    id: "NoticeInfoPopup",
    popupName: "공지사항 상세",
    width: 1040
  };
  com.win.openPopup($p, url, options, data);
};
scwin.noticeDtlCallback = function (refreshYn) {
  if (refreshYn === 'Y') {
    scwin.search = true;
    com.sbm.execute($p, sbm_getNoticeList);
  }
};
scwin.setFile = function (data, formattedData, rowIndex, colIndex) {
  let fileCnt = dlt_notice.getCellData(rowIndex, "fileCnt");
  let imgUrl = gcm.CONTEXT_PATH + "/cm/images/common/ico_file.svg";
  if (fileCnt > 0) {
    return "<img src='" + imgUrl + "'>";
  }
  return "";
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
  com.sbm.execute($p, sbm_getNoticeList);
};
scwin.page_list_onchange = function (current, before) {
  dma_search.set("currentPage", current);
  com.sbm.execute($p, sbm_getNoticeList);
};

//달력 열기 이외의 영역을 클릭한 경우 달력 닫기
scwin.div_body_onclick = function (e) {
  var obj = e.composedPath()[0];
  udc_cal.hideCalendar($(obj).prop("id"));
};
scwin.btn_excel_onclick = function (e) {
  com.sbm.execute($p, sbm_getNoticeListForExcel);
};
scwin.sbm_getNoticeListForExcel_submitdone = function (e) {
  var options = {
    common: {
      fileName: "공지사항.xlsx",
      showProcess: true
    },
    excelInfo: [{
      dataListId: "dlt_excelNotice",
      headerColor: "#DBEEF3"
    }]
  };
  com.data.downloadMultipleDataList($p, options);
};
}}}]},{T:1,N:'w2:require',A:{as:'udc_fromToCalendar',type:'page',variableClone:'true',src:'/cm/udc/fromToCalendar.xml'}}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'div_body',style:'','ev:onclick':'scwin.div_body_onclick'},E:[{T:1,N:'xf:group',A:{class:'shbox',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'',id:'tbl_search',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'900',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:120px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:160px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:60px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:200px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'공지 유형',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{id:'sbx_system',chooseOption:'true',style:'',submenuSize:'auto',allOption:'',disabled:'false',direction:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',ref:'data:dma_search.boardType',chooseOptionLabel:'-전체-'},E:[{T:1,N:'xf:choices'}]}]},{T:1,N:'xf:group',A:{class:'w2tb_th',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'등록일',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td',id:''},E:[{T:1,N:'w2:udc_fromToCalendar',A:{refStDt:'boardFromDate',style:'',id:'udc_cal',refEdDt:'boardRegDate',refDataMap:'dma_search'}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'','ev:onclick':'scwin.btn_search_onclick',id:'trigger1',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'dfbox'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'fr'},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_totalCnt',label:'0',style:'',dataType:'number',displayFormat:'#,###'}},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'건',style:''}},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel',id:'btn_excel',style:'',type:'button',disabled:'','ev:onclick':'scwin.btn_excel_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{id:'',class:'gvwbox wq_flx ',style:'margin-bottom:0;'},E:[{T:1,N:'w2:gridView',A:{rowStatusWidth:'',checkReadOnlyOnCut:'',keepDefaultColumnWidth:'true',adaptive:'',focusMode:'none',filterFocusMode:'',id:'grd_notice',class:'wq_gvw',captionTitle:'','ev:oncellclick':'scwin.grd_notice_oncellclick',useCtrlOnMultisort:'true',fixedRow:'0',rowStatusVisible:'false',tooltipDisplay:'true',copyType:'native',dataList:'data:dlt_notice',style:'min-height:200px;',useCtrlKey:'false',fixedRightColumn:'0',autoFitMinWidth:'800',oddEvenColorDisplay:'false',scrollXNative:'true',scrollByColumn:'true',scrollByColumnAdaptive:'true',autoFit:'allColumn',rowNumVisible:'true',rowNumHeaderValue:'No.',readOnly:'true'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'120',inputType:'text',style:'',id:'column4',value:'공지유형',displayMode:'label',fixColumnWidth:'true',minWidth:'120'}},{T:1,N:'w2:column',A:{width:'700',inputType:'text',style:'',id:'column3',value:'제목',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column2',value:'첨부파일',displayMode:'label',fixColumnWidth:'true',minWidth:'70'}},{T:1,N:'w2:column',A:{width:'120',inputType:'text',style:'',id:'column1',value:'등록일',displayMode:'label',fixColumnWidth:'true',minWidth:'120'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:';cursor:pointer;',id:'boardTypeNm',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:';cursor:pointer;',id:'boardTitle',value:'',displayMode:'label',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:';cursor:pointer;',id:'fileYn',value:'',displayMode:'label',customFormatter:'scwin.setFile'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:';cursor:pointer;',id:'boardRegDate',value:'',displayMode:'label',dataType:'text'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'paging',id:'',style:''},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'medium',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled','ev:onviewchange':'scwin.sbx_pageSize_onviewchange',id:'sbx_pageSize',ref:'data:dma_search.pageSize',style:'width:90px;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'10'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'10'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'20'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'20'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'30'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'30'}]}]}]}]},{T:1,N:'w2:pageList',A:{class:'wq_pglist',displayButtonType:'display',displayFormat:'#','ev:onchange':'scwin.page_list_onchange',id:'page_list',pageSize:'10',renderType:'',style:''}}]}]}]}]}]})