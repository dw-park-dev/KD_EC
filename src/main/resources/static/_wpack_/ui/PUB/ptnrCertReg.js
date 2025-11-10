/*amd /ui/PUB/ptnrCertReg.xml 9535 70df8f64da20783db13eccb1b17de509f0934815a508908eacc74c5cf6f30adc */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dataList3',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'col2',name:'일련번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col3',name:'공인인증번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col4',name:'등록일',dataType:'text'}}]},{T:1,N:'w2:data',A:{use:'true'},E:[{T:1,N:'w2:row',E:[{T:1,N:'col2',E:[{T:4,cdata:'0000001'}]},{T:1,N:'col3',E:[{T:4,cdata:'cn=대한보일러,sdiasduasd7sdu'}]},{T:1,N:'col4',E:[{T:4,cdata:'2025-01-01'}]}]},{T:1,N:'w2:row',E:[{T:1,N:'col2',E:[{T:4,cdata:'0000001'}]},{T:1,N:'col3',E:[{T:4,cdata:'cn=대한보일러,sdiasduasd7sdu'}]},{T:1,N:'col4',E:[{T:4,cdata:'2025-01-01'}]}]},{T:1,N:'w2:row',E:[{T:1,N:'col2',E:[{T:4,cdata:'0000001'}]},{T:1,N:'col3',E:[{T:4,cdata:'cn=대한보일러,sdiasduasd7sdu'}]},{T:1,N:'col4',E:[{T:4,cdata:'2025-01-01'}]}]},{T:1,N:'w2:row',E:[{T:1,N:'col2',E:[{T:4,cdata:'0000001'}]},{T:1,N:'col3',E:[{T:4,cdata:'cn=대한보일러,sdiasduasd7sdu'}]},{T:1,N:'col4',E:[{T:4,cdata:'2025-01-01'}]}]},{T:1,N:'w2:row',E:[{T:1,N:'col2',E:[{T:4,cdata:'0000001'}]},{T:1,N:'col3',E:[{T:4,cdata:'cn=대한보일러,sdiasduasd7sdu'}]},{T:1,N:'col4',E:[{T:4,cdata:'2025-01-01'}]}]}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getBidMstList',ref:'data:json,dma_search',target:'data:json,dlt_bidMstList',action:'/bidding/getBidMstList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_getBidMstList_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getBidDtlList',ref:'data:json,dma_dtlSearch',target:'data:json,dlt_bidDtlList',action:'/bidding/getBidDtlList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_getBidDtlList_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getBidChartList',ref:'data:json,dma_dtlSearch',target:'data:json,dlt_bidChartList',action:'/bidding/getBidChartList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){// TODO: grd_bidMst 더블 클릭 시 FrmBidMasterA 파일 오픈

scwin.onpageload = function () {
  var codeOptions = [{
    "code": "BBSTSS",
    "compID": "sbx_bidSts"
  }, {
    "code": "BBBWAY",
    "compID": "sbx_bidWay"
  }, {
    "code": "BBKIND",
    "compID": "sbx_bidKind"
  }, {
    "code": "BBDLVC",
    "compID": "sbx_dlvCon"
  }];
  com.data.setElecContCommonCode($p, codeOptions);
  pgl_exam1.setCount(14);
  pgl_exam1.setSelectedIndex(1);
};
scwin.ondataload = function () {
  scwin.btn_search_onclick();
};
scwin.btn_search_onclick = function () {
  com.sbm.execute($p, sbm_getBidMstList);
};
scwin.ipt_bidCurntNm_onclick = function (e) {
  var rowJSON = {};
  var data = {
    data: rowJSON,
    callbackFn: "scwin.searchEmpInfoCallback"
  };
  var options = {
    id: "EmpInfoPopup",
    popupName: "사원검색",
    modal: true,
    width: 680,
    height: 430
  };
  com.win.openPopup($p, "/ui/bidding/popup/empInfoPopup.xml", options, data);
};
scwin.searchEmpInfoCallback = function (returnValue) {
  var selectedEmpInfo = returnValue;
  ipt_bidCurntNm.setValue(selectedEmpInfo.empNm);
  dma_search.set("bidCurntPerson", selectedEmpInfo.empId);
};
scwin.grd_bidMst_oncellclick = function (row, col, colId) {
  let rowObj = this.getRowJSON(row);
  dma_dtlSearch.set("bidMsgNo", rowObj.bidMsgNo);
  com.sbm.execute($p, sbm_getBidDtlList);
};
scwin.grd_bidDtl_oncellclick = function (row, col, colId) {
  let rowObj = this.getRowJSON(row);
  dma_dtlSearch.set("bidMsgNo", rowObj.bidMsgNo);
  dma_dtlSearch.set("psnr", rowObj.psnr);
  com.sbm.execute($p, sbm_getBidChartList);
};
scwin.sbm_getBidMstList_submitdone = function (e) {
  dlt_bidDtlList.removeAll();
  // TODO: 차트 그리드 제거
};
scwin.sbm_getBidDtlList_submitdone = function (e) {
  // TODO: 차트 그리드 제거
};
}}}]},{T:1,N:'w2:require',A:{as:'udc_fromToCalendar',type:'page',variableClone:'true',src:'/cm/udc/fromToCalendar.xml'}}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'w2:textbox',A:{class:'title2',id:'',label:'공인인증등록',style:'',tagname:'div'}},{T:1,N:'xf:group',A:{class:'shbox',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'',id:'tbl_search',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'900',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:120px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:180px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'req',id:'',label:'등록일',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'sbx_grpCd',ref:'',renderType:'native',style:'width:150px;display: none;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_commonSearchItem'},E:[{T:1,N:'xf:label',A:{ref:'grpCd'}},{T:1,N:'xf:value',A:{ref:'grpCd'}}]}]}]},{T:1,N:'w2:inputCalendar',A:{id:'',style:'',calendarValueType:'yearMonthDate'}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'','ev:onclick':'scwin.btn_search_onclick',id:'trigger1',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'table-head',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'right',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel','ev:onclick':'scwin.btn_cancelGrp_onclick',id:'',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀 다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{id:'',class:'',style:'margin-bottom:30px;'},E:[{T:1,N:'w2:gridView',A:{rowStatusWidth:'',rowNumVisible:'true',checkReadOnlyOnCut:'',keepDefaultColumnWidth:'true',adaptive:'',focusMode:'row',filterFocusMode:'',id:'grd_bidMst',class:'',captionTitle:'','ev:oncellclick':'scwin.grd_bidMst_oncellclick',scrollByColumnAdaptive:'false',useCtrlOnMultisort:'true',fixedRow:'0',rowStatusVisible:'false',tooltipDisplay:'true',dataList:'data:dataList3',style:'min-height:100px;padding-bottom:20px;',visibleRowNum:'5',useCtrlKey:'false',fixedRightColumn:'0',autoFitMinWidth:'800',oddEvenColorDisplay:'false',scrollXNative:'true',autoFit:'allColumn',rowNumHeaderValue:'순번'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'100',inputType:'text',style:'',id:'column3',value:'일련번호',displayMode:'label',fixColumnWidth:'true'}},{T:1,N:'w2:column',A:{width:'400',inputType:'text',style:'',id:'column2',value:'공인인증번호',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'120',inputType:'text',style:'',id:'column1',value:'등록일',displayMode:'label',fixColumnWidth:'true'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col2',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col3',value:'',displayMode:'label',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col4',value:'',displayMode:'label'}}]}]}]},{T:1,N:'xf:group',A:{class:'paging',id:'',style:''},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled','ev:onviewchange':'scwin.sbx_choiceBox_onviewchange',id:'',ref:'',style:'width:90px;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'10'}]},{T:1,N:'xf:value'}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'20'}]},{T:1,N:'xf:value'}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'30'}]},{T:1,N:'xf:value'}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'40'}]},{T:1,N:'xf:value'}]}]}]},{T:1,N:'w2:pageList',A:{class:'wq_pglist',displayButtonType:'display',displayFormat:'#','ev:onchange':'','ev:onclick':'scwin.pgl_list_onclick',id:'pgl_exam1',pageSize:'10',pagingType:'2',renderType:'',style:''}}]}]}]}]}]}]})