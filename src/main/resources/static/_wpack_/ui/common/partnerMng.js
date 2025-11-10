/*amd /ui/common/partnerMng.xml 16113 9fa1a80ec60934c94a8385e1111635e2d85e4d21d6687c706c199b96818704fb */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'w2:MSA'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{id:'dlt_partner',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'partnerId',name:'파트너 ID',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerClass',name:'파트너 등급',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerNm',name:'파트너명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerNm2',name:'파트너명2',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerAddr',name:'파트너 주소',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerZip',name:'우편번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerRep',name:'대표자명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerBizNo',name:'사업자 등록번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerBizNm',name:'업태',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerTel',name:'파트너 전화번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerHp',name:'파트너 휴대전화번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerFax',name:'파트너 팩스번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerEmail',name:'파트너 이메일',dataType:'text'}},{T:1,N:'w2:column',A:{id:'useYn',name:'사용 여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'modEmpNo',name:'수정자 ID',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerKdGrp',name:'파트너 KD 그룹',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerVkGrp',name:'파트너 VK 그룹',dataType:'text'}},{T:1,N:'w2:column',A:{id:'delYn',name:'삭제',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'partnerId',name:'파트너',dataType:'text'}},{T:1,N:'w2:key',A:{id:'partnerNm',name:'파트너명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'partnerClass',name:'파트너 등급',dataType:'text'}},{T:1,N:'w2:key',A:{id:'partnerKdGrp',name:'partnerKdGrp',dataType:'text'}},{T:1,N:'w2:key',A:{id:'partnerVkGrp',name:'partnerVkGrp',dataType:'text'}},{T:1,N:'w2:key',A:{id:'currentPage',name:'현재페이지',dataType:'text',defaultValue:'1'}},{T:1,N:'w2:key',A:{id:'pageSize',name:'페이지출력개수',dataType:'text',defaultValue:'10'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_totalCnt'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'totalCnt',name:'총개수',dataType:'number'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list','ev:oncelldatachange':'',id:'dlt_excelPartner',repeatNode:'map',saveRemovedData:'true',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'partnerId',name:'협력사코드'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerClass',name:'협력사구분'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerNm',name:'협력사명1'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerNm2',name:'협력사명2'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerBizNo',name:'사업자 등록번호'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerAddr',name:'주소'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerZip',name:'우편번호'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerRep',name:'대표자명'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerEmail',name:'E-mail'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getPartnerList',ref:'data:json,dma_search',target:'data:json,["dlt_partner", "dma_totalCnt"]',action:'/api/common/getPartnerList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getPartnerList_submitdone',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_savePartnerList',ref:'data:json,{"action":"modified","id":"dlt_partner"}',target:'',action:'/api/common/savePartnerList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_savePartnerList_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getPartnerListForExcel',ref:'data:json,dma_search',target:'data:json,dlt_excelPartner',action:'/api/common/getPartnerListForExcel',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getPartnerListForExcel_submitdone',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{lazy:'false',type:'text/javascript'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.search = true;
scwin.onpageload = function () {
  var codeOptions = [{
    "code": "AABIZC",
    "compID": "sbx_partner"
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
scwin.btn_search_onclick = function () {
  scwin.search = true;
  com.sbm.execute($p, sbm_getPartnerList);
};
scwin.sbm_getPartnerList_submitdone = function (e) {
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
  com.sbm.execute($p, sbm_getPartnerList);
};
scwin.page_list_onchange = function (current, before) {
  dma_search.set("currentPage", current);
  com.sbm.execute($p, sbm_getPartnerList);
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
  com.sbm.execute($p, sbm_getPartnerListForExcel);
};
scwin.sbm_getPartnerListForExcel_submitdone = function (e) {
  var options = {
    common: {
      fileName: "협력사관리.xlsx",
      showProcess: true,
      autoSizeColumn: true
    },
    excelInfo: [{
      dataListId: "dlt_excelPartner",
      headerColor: "#DBEEF3"
    }]
  };
  com.data.downloadMultipleDataList($p, options);
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox',id:'tbl_search',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox_inner',id:'',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'768',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:200px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:200px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:200px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:200px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'widt',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'협력사구분',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{ref:'data:dma_search.partnerClass',submenuSize:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',chooseOption:'true',disabled:'false',style:'width:150px;',allOption:'',id:'sbx_partner',class:'',direction:'auto','ev:onviewchange':'scwin.sbx_system_onviewchange',chooseOptionLabel:'선택하세요'}},{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'협력사명',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:input',A:{class:'',id:'',placeholder:'',style:'width:100%;',ref:'data:dma_search.partnerNm'}}]},{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'고객그룹',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:input',A:{class:'',id:'',placeholder:'',style:'width:100%;',ref:'data:dma_search.partnerKdGrp'}}]},{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'영업그룹',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:input',A:{class:'',id:'',placeholder:'',style:'width:100%;',ref:'data:dma_search.partnerVkGrp'}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'',id:'btn_search',style:'',type:'button','ev:onclick':'scwin.btn_search_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'btn_shbox',id:'',style:''}}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'dfbox'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'fr'},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_totalCnt',label:'0',style:'',dataType:'number',displayFormat:'#,###'}},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'건',style:''}},{T:1,N:'xf:trigger',A:{type:'button',style:'',id:'btn_add',class:'btn_cm row_add','ev:onclick':'scwin.btn_add_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm',id:'btn_cancel',style:'',type:'button','ev:onclick':'scwin.btn_cancel_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'취소'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel',id:'btn_excel',style:'',type:'button',disabled:'','ev:onclick':'scwin.btn_excel_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'gvwbox wq_flx type-small',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',class:'wq_gvw',dataList:'data:dlt_partner','ev:oncellclick':'scwin.grd_partner_oncellclick','ev:oneditkeyup':'',fixedColumnWithHidden:'true',id:'grd_partner',ignoreCellClick:'false',rowNumVisible:'true',rowStatusWidth:'',scrollByColumn:'false',style:'height:243px;',useShiftKey:'true',copyType:'native',keepDefaultColumnWidth:'true',autoFitMinWidth:'1024',sortable:'false',defaultCellHeight:'26',rowNumHeaderValue:'No.',tooltipDisplay:'true',overflowX:'scroll',scrollXNative:'true',oddEvenColorDisplay:'false'},E:[{T:1,N:'w2:header',A:{id:'header1',style:''},E:[{T:1,N:'w2:row',A:{id:'row2',style:''},E:[{T:1,N:'w2:column',A:{width:'110',blockSelect:'false',displayMode:'label',id:'partnerId',inputType:'text',value:'협력사코드',dataType:'text'}},{T:1,N:'w2:column',A:{width:'80',blockSelect:'false',displayMode:'label',id:'partnerClass',inputType:'text',value:'협력사구분',dataType:'text'}},{T:1,N:'w2:column',A:{width:'150',blockSelect:'false',displayMode:'label',id:'partnerNm',inputType:'text',value:'협력사명1',dataType:'text',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'230',blockSelect:'false',displayMode:'label',id:'partnerNm2',inputType:'text',value:'협력사명2',dataType:'text',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'100',blockSelect:'false',displayMode:'label',id:'partnerBizNo',inputType:'text',value:'사업자번호',dataType:'text',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'250',blockSelect:'false',displayMode:'label',id:'partnerAddr',inputType:'text',value:'주소',dataType:'text'}},{T:1,N:'w2:column',A:{width:'80',blockSelect:'false',displayMode:'label',id:'partnerZip',inputType:'text',value:'우편번호',dataType:'text',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'60',blockSelect:'false',displayMode:'label',id:'partnerRep',inputType:'text',value:'대표자',dataType:'text'}},{T:1,N:'w2:column',A:{width:'150',blockSelect:'false',displayMode:'label',id:'partnerEmail',inputType:'text',value:'E-Mail',dataType:'text'}}]}]},{T:1,N:'w2:gBody',A:{id:'gBody4',style:''},E:[{T:1,N:'w2:row',A:{id:'row5',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerId',inputType:'text',width:'110',ignoreStatus:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerClass',inputType:'text',width:'171'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerNm',inputType:'text',width:'171',textAlign:'left'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerNm2',inputType:'text',width:'171',textAlign:'left'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerBizNo',inputType:'text',width:'171',textAlign:'left'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerAddr',inputType:'text',width:'171',textAlign:'left'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerZip',inputType:'text',width:'171',textAlign:'left'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerRep',inputType:'text',width:'171'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerEmail',inputType:'text',width:'171'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'paging',id:'',style:''},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'medium',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled','ev:onviewchange':'scwin.sbx_pageSize_onviewchange',id:'sbx_pageSize',ref:'data:dma_search.pageSize',style:'width:90px;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'10'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'10'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'20'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'20'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'30'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'30'}]}]}]}]},{T:1,N:'w2:pageList',A:{class:'wq_pglist',displayButtonType:'display',displayFormat:'#','ev:onchange':'scwin.page_list_onchange',id:'page_list',pageSize:'10',renderType:'',style:''}}]},{T:1,N:'xf:group',A:{class:'btn-area',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue',id:'btn_save',style:'',type:'button','ev:onclick':'scwin.btn_save_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]}]}]}]}]}]})