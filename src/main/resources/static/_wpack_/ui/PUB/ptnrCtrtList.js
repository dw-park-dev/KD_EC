/*amd /ui/PUB/ptnrCtrtList.xml 19957 9a8f926b80be12bf64f5cb7558b98c10d8b2d7bb95c27d24a435cf1fd7a14f46 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dataList3',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'col1',name:'협력사확인여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col2',name:'파일명',dataType:'text'}}]},{T:1,N:'w2:data',A:{use:'true'},E:[{T:1,N:'w2:row',E:[{T:1,N:'col1',E:[{T:4,cdata:'1'}]},{T:1,N:'col2',E:[{T:4,cdata:'2025년 파일명.pdf'}]}]}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dataList4',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'col1',name:'일련번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col2',name:'계약시작일',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col3',name:'계약만료일',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col4',name:'생성일자',dataType:'text'}}]},{T:1,N:'w2:data',A:{use:'true'},E:[{T:1,N:'w2:row',E:[{T:1,N:'col1',E:[{T:4,cdata:'00000'}]},{T:1,N:'col2',E:[{T:4,cdata:'2025-03-01'}]},{T:1,N:'col3',E:[{T:4,cdata:'2025-03-01'}]},{T:1,N:'col4',E:[{T:4,cdata:'2025-03-01'}]}]}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dataList5',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'col1',name:'계약관리번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col2',name:'계약번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col3',name:'상태',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col4',name:'업무',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col5',name:'유형',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col6',name:'자동연장',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col7',name:'계약명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col8',name:'경동코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col9',name:'경동',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col10',name:'사업자번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col11',name:'경동주소',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col12',name:'계약담당',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col13',name:'협력사코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col14',name:'협력사',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col15',name:'협력사주소',dataType:'text'}},{T:1,N:'w2:column',A:{id:'col16',name:'우편번호',dataType:'text'}}]},{T:1,N:'w2:data',A:{use:'true'}}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getPartnerList',ref:'data:json,dma_search',target:'data:json,["dlt_partner"]',action:'/common/getPartnerList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getPartnerList_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_savePartnerList',ref:'data:json,{"action":"modified","id":"dlt_partner"}',target:'',action:'/common/savePartnerList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_savePartnerList_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.pageItemCnt = 10;
scwin.onpageload = function () {
  //udc_fromToCalendar.setValue("220022");
  var codeOptions = [{
    "code": "AASTSS",
    "compID": "sbx_contSts"
  }, {
    "code": "AAKIND",
    "compID": "sbx_contKind"
  }, {
    "code": "AABIZC",
    "compID": "sbx_contBizc"
  }];
  com.data.setElecContCommonCode($p, codeOptions);
  pgl_exam1.setCount(14);
  pgl_exam1.setSelectedIndex(1);
  com.win.setEnterKeyEvent($p, tbl_search, scwin.btn_search_onclick);
};

/**
 * 화면 초기화 데이터가 모두 로딩되면 발생하는 이벤트
 */
scwin.ondataload = function () {};
scwin.btn_search_onclick = function () {
  scwin.search(1, "Y");
};
scwin.search = function (idx, strYn) {
  dma_page.set("TOTAL_YN", strYn);
  dma_page.set("START_NUM", (com.num.parseInt($p, idx) + 1) * scwin.pageItemCnt);
  dma_page.set("END_NUM", scwin.pageItemCnt);
  dma_page.set("SORT_COLUMN", "SEQ");
  dma_page.set("SORT_METHOD", "DESC");
  com.sbm.execute($p, sbm_getPartnerList);
};
scwin.sbm_getPartnerList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    spn_grpCnt.setValue(dlt_partner.getRowCount());
    var firstYn = dma_page.get("TOTAL_YN");
    if (firstYn == "Y") {
      // var totalCnt = com.num.ceil(e.responseJSON.TOTAL_CNT.CNT / scwin.pageItemCnt);
      // page_list.setCount(totalCnt);
    }
  }
};

// 추가 버튼 클릭 이벤트
scwin.btn_add_onclick = function (e) {
  var idx = com.data.insertRow($p, grd_partner);
  dlt_partner.setCellData(idx, "useYn", 'Y');
  dlt_partner.setCellData(idx, "delYn", 'N');
  grd_partner.setFocusedCell(idx, "partnerId", true);
};

// 취소 버튼 클릭 이벤트
scwin.btn_cancel_onclick = function (e) {
  com.data.undoGridView($p, grd_partner);
};

// 저장 버튼 클릭 이벤트
scwin.btn_save_onclick = function (e) {
  if (com.data.isModified($p, dlt_partner)) {
    var valInfo = [{
      id: "partnerId",
      mandatory: true
    }, {
      id: "partnerClass",
      mandatory: true
    }, {
      id: "partnerNm",
      mandatory: true
    }];
    if (com.data.validateGridView($p, grd_partner, valInfo)) {
      com.win.confirm($p, "저장하시겠습니까?", function (res) {
        if (res.clickValue === true) {
          com.sbm.execute($p, sbm_savePartnerList);
        }
      });
    }
  } else {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00032"));
  }
};
scwin.sbm_savePartnerList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    scwin.btn_search_onclick(1, "Y");
  }
};
scwin.btn_excel_onclick = function (e) {
  let options = {
    fileName: "협력사관리"
  };
  com.data.downloadGridViewExcel($p, grd_partner, options);
};
scwin.page_list_onclick = function (idx) {
  scwin.btn_search_onclick(idx, "N");
  page_list.setSelectedIndex(idx);
};
}}}]},{T:1,N:'w2:require',A:{as:'udc_fromToCalendar',type:'page',variableClone:'true',src:'/cm/udc/fromToCalendar.xml'}}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'w2:textbox',A:{class:'title2',id:'',label:'전자계약현황',style:'',tagname:'div'}},{T:1,N:'xf:group',A:{class:'shbox',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'',id:'tbl_search',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'900',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:120px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:230px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:120px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:230px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:120px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:230px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:120px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:230px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'req',id:'',label:'계약관리번호',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'sbx_grpCd',ref:'',renderType:'native',style:'width:150px;display: none;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_commonSearchItem'},E:[{T:1,N:'xf:label',A:{ref:'grpCd'}},{T:1,N:'xf:value',A:{ref:'grpCd'}}]}]}]},{T:1,N:'xf:input',A:{class:'',id:'',placeholder:'',ref:'data:dma_search.bidMsgNo',style:'width:100%;'}}]},{T:1,N:'xf:group',A:{class:'w2tb_th',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'계약기간',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td',id:''},E:[{T:1,N:'w2:udc_fromToCalendar',A:{id:'',refDataMap:'',refEdDt:'',refStDt:'',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'req',id:'',label:'상태',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'selectbox4',ref:'',renderType:'native',style:'width:150px;display: none;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_commonSearchItem'},E:[{T:1,N:'xf:label',A:{ref:'grpCd'}},{T:1,N:'xf:value',A:{ref:'grpCd'}}]}]}]},{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'true',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled','ev:onviewchange':'scwin.sbx_choiceBox_onviewchange',id:'',ref:'',style:'width:100%;',submenuSize:'auto',chooseOptionLabel:''},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_bidStsList'},E:[{T:1,N:'xf:label',A:{ref:'codeNm'}},{T:1,N:'xf:value',A:{ref:'comCd'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'req',id:'',label:'협력업체',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'selectbox9',ref:'',renderType:'native',style:'width:150px;display: none;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_commonSearchItem'},E:[{T:1,N:'xf:label',A:{ref:'grpCd'}},{T:1,N:'xf:value',A:{ref:'grpCd'}}]}]}]},{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'true',chooseOptionLabel:'',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled','ev:onviewchange':'scwin.sbx_choiceBox_onviewchange',id:'',ref:'',style:'width:100%;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_bidWayList'},E:[{T:1,N:'xf:label',A:{ref:'codeNm'}},{T:1,N:'xf:value',A:{ref:'comCd'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'w2:attributes'},{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'','ev:onclick':'scwin.btn_search_onclick',id:'trigger1',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'table-head',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'right',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel','ev:onclick':'scwin.btn_cancelGrp_onclick',id:'',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀 다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{id:'',class:'',style:'margin-bottom:30px;'},E:[{T:1,N:'w2:gridView',A:{class:'wq_gvw',dataList:'data:dataList5',autoFit:'none',autoFitMinWidth:'1024','ev:oncellclick':'scwin.grd_partner_oncellclick','ev:oneditkeyup':'',fixedColumnWithHidden:'true',id:'grd_partner',ignoreCellClick:'false',rowNumHeaderValue:'No.',rowNumVisible:'true',rowStatusWidth:'',sortable:'false',style:'min-height:200px;padding-bottom:15px;box-sizing:content-box;',tooltipDisplay:'true',useShiftKey:'true',visibleRowNum:'5',scrollXNative:'true',oddEvenColorDisplay:'false'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column16',value:'계약관리번호',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'120',inputType:'text',style:'',id:'column15',value:'계약번호',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'100',inputType:'text',style:'',id:'column14',value:'상태',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column13',value:'업무',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column12',value:'유형',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column11',value:'자동연장',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'200',inputType:'text',style:'',id:'column10',value:'계약명',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'150',inputType:'text',style:'',id:'column9',value:'경동코드',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'100',inputType:'text',style:'',id:'column8',value:'경동',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'150',inputType:'text',style:'',id:'column7',value:'사업자번호',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'300',inputType:'text',style:'',id:'column6',value:'경동주소',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'100',inputType:'text',style:'',id:'column5',value:'계약담당',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'100',inputType:'text',style:'',id:'column4',value:'협력사코드',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'100',inputType:'text',style:'',id:'column3',value:'협력사',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'300',inputType:'text',style:'',id:'column2',value:'협력사주소',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'100',inputType:'text',style:'',id:'column1',value:'우편번호',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col1',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col2',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col3',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col4',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col5',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col6',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col7',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col8',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col9',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col10',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col11',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col12',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col13',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col14',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col15',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col16',value:'',displayMode:'label'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'paging',id:'',style:''},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled','ev:onviewchange':'scwin.sbx_choiceBox_onviewchange',id:'',ref:'',style:'width:90px;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'10'}]},{T:1,N:'xf:value'}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'20'}]},{T:1,N:'xf:value'}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'30'}]},{T:1,N:'xf:value'}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'40'}]},{T:1,N:'xf:value'}]}]}]},{T:1,N:'w2:pageList',A:{class:'wq_pglist',displayButtonType:'display',displayFormat:'#','ev:onchange':'','ev:onclick':'scwin.pgl_list_onclick',id:'pgl_exam1',pageSize:'10',pagingType:'2',renderType:'',style:''}}]},{T:1,N:'xf:group',A:{id:'',class:'wrap-type1'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:''},E:[{T:1,N:'w2:textbox',A:{class:'title1',id:'',label:'계약서 파일',style:'',tagname:'div'}},{T:1,N:'w2:gridView',A:{adaptive:'',adaptiveThreshold:'',autoFit:'allColumn',captionTitle:'',checkReadOnlyOnCut:'',class:'',dataList:'data:dataList3','ev:oncellclick':'scwin.grd_bidDtl_oncellclick',focusMode:'row',id:'gridView3',keepDefaultColumnWidth:'true',rowStatusHeaderValue:'상태',rowStatusVisible:'false',rowStatusWidth:'',style:'min-height:100px;',tooltipDisplay:'true',visibleRowNum:'3'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'100',inputType:'text',style:'',id:'column2',value:'협력사확인여부',displayMode:'label',fixColumnWidth:'true',minWidth:'100'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column1',value:'파일명',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'checkbox',style:'',id:'col1',value:'',displayMode:'label',checkboxLabel:'선택'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col2',value:'',displayMode:'label',textAlign:'left'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'',id:'',style:''},E:[{T:1,N:'w2:textbox',A:{class:'title1',id:'',label:'자동연장이력',style:'',tagname:'div'}},{T:1,N:'w2:gridView',A:{adaptive:'',adaptiveThreshold:'',autoFit:'allColumn',captionTitle:'',checkReadOnlyOnCut:'',class:'',dataList:'data:dataList4','ev:oncellclick':'scwin.grd_bidDtl_oncellclick',focusMode:'row',id:'gridView2',keepDefaultColumnWidth:'true',rowStatusHeaderValue:'상태',rowStatusVisible:'false',rowStatusWidth:'',scrollByColumn:'false',scrollByColumnAdaptive:'false',style:'min-height:100px;',tooltipDisplay:'true',visibleRowNum:'3'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column4',value:'일련번호',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column3',value:'계약시작일',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column2',value:'계약만료일',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column1',value:'생성일자',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col1',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col2',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col3',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col4',value:'',displayMode:'label'}}]}]}]}]}]}]}]}]}]})