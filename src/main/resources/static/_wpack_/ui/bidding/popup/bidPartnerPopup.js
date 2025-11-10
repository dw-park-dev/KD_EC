/*amd /ui/bidding/popup/bidPartnerPopup.xml 5745 b0e1b351cc387c5e3c4f3e711ee1c5447710cb6bc6fe9ba2843e0e5f1299d43c */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search',style:''},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'partnerId',name:'거래처코드'}},{T:1,N:'w2:key',A:{id:'partnerNm',name:'거래처명',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_bidPartnerList',repeatNode:'map',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'chk',name:'선택',dataType:'text'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerId',name:'거래처코드'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerNm',name:'거래처명'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerNm2',name:'거래처명2'}},{T:1,N:'w2:column',A:{dataType:'text',id:'partnerAddr',name:'주소'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getBidPartnerList',ref:'data:json,dma_search',target:'data:json,dlt_bidPartnerList',action:'/api/bidding/getBidPartnerList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submitdone':'','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.param = com.data.getParameter($p);

/**
  * 초기 스크립트 수행 함수 정의
  */
scwin.onpageload = function () {
  if (scwin.param.data != null) {
    dma_search.setJSON(scwin.param.data);
  }
};
scwin.ondataload = function () {
  com.sbm.execute($p, sbm_getBidPartnerList);
};
scwin.btn_search_onclick = function (e) {
  dlt_bidPartnerList.clearFilter();
  // partnerId 필터
  dlt_bidPartnerList.setColumnFilter({
    type: 'row',
    colIndex: 'partnerId',
    key: dma_search.get('partnerId'),
    condition: 'and'
  });
  // partnerNm 필터
  dlt_bidPartnerList.setColumnFilter({
    type: 'row',
    colIndex: 'partnerNm',
    key: dma_search.get('partnerNm'),
    condition: 'and'
  });
};
scwin.btn_select_onclick = function (e) {
  let checkedList = grd_bidPartner.getCheckedJSON('chk');
  if (checkedList.length == 0) {
    com.win.alert($p, "선택된 데이터가 없습니다");
    return;
  }
  com.win.closePopup($p, grd_bidPartner.getCheckedJSON('chk'));
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{id:'',class:'pop_contents title-on'},E:[{T:1,N:'xf:group',A:{style:'',tagname:'div',class:'search-box1'},E:[{T:1,N:'xf:group',A:{id:'',class:'box'},E:[{T:1,N:'w2:textbox',A:{id:'',label:'거래처코드',style:''}},{T:1,N:'xf:group',A:{tagname:'div',style:'flex:1;',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'3'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_partnerId',ref:'data:dma_search.partnerId'}}]},{T:1,N:'w2:textbox',A:{id:'',label:'거래처명',style:''}},{T:1,N:'xf:group',A:{class:'',style:'flex:1;',tagname:'div'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'3'}]}]},{T:1,N:'xf:input',A:{id:'ipt_partnerNm',ref:'data:dma_search.partnerNm',style:'width:100%;'}}]},{T:1,N:'xf:group',A:{tagname:'div',style:'',class:''},E:[{T:1,N:'xf:trigger',A:{disabled:'',style:'',id:'btn_search',type:'button',class:'btn_cm sch','ev:onclick':'scwin.btn_search_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'검색'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue sch',disabled:'',id:'btn_select',style:'',type:'button','ev:onclick':'scwin.btn_select_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'선택'}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',class:'wq_gvw',dataList:'data:dlt_bidPartnerList',defaultCellHeight:'46',id:'grd_bidPartner',oddEvenColorDisplay:'false',rowMouseOver:'false',style:'min-height:100px;',visibleRowNum:'10',focusMode:'none','ev:oncelldblclick':'scwin.grd_empInfoList_oncelldblclick',readOnly:'true'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'checkbox',style:'',checkboxLabel:'선택',id:'column5',allOption:'true',value:'선택',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column12',value:'거래처코드',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column13',value:'거래처명',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column14',value:'거래처명2',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column15',value:'주소',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'checkbox',style:'',checkboxLabel:'선택',id:'chk',allOption:'true',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'partnerId',value:'',displayMode:'label',displayFormatter:'com.data.formatPartnerId'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'partnerNm',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'partnerNm2',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'partnerAddr',value:'',displayMode:'label'}}]}]}]}]}]}]}]}]})