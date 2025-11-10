/*amd /ui/contPop/newPartnerAccountCreatePop.xml 5863 d0407402e65332eaa4d8d5b2c736df1485a1a54821b5a75abc1c8e2d1804702e */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search',style:''},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'memberId',name:'검색어'}},{T:1,N:'w2:key',A:{dataType:'text',id:'kunnr',name:'대리점코드'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_partnerAuthority',repeatNode:'map',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'authorityCd',name:'권한코드'}},{T:1,N:'w2:column',A:{dataType:'text',id:'authorityNm',name:'권한명'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_newPartner',style:''},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'authorityCd',name:'권한코드'}},{T:1,N:'w2:key',A:{dataType:'text',id:'kunnr',name:'대리점코드'}},{T:1,N:'w2:key',A:{dataType:'text',id:'memberNm',name:'성명'}},{T:1,N:'w2:key',A:{dataType:'text',id:'phoneNo',name:'핸드폰번호'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getPartnerAuthorityList',ref:'data:json,dma_search',target:'data:json,dlt_partnerAuthority',action:'/api/system/partner/getPartnerAuthorityList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){/**
  * 초기 스크립트 수행 함수 정의
  */
scwin.onpageload = function () {
  scwin.param = com.data.getParameter($p);
  dma_search.set("kunnr", scwin.param.data.kunnr);
  dma_search.set("memberId", gcm.user.memberId);
  dma_newPartner.set("kunnr", scwin.param.data.kunnr);
  scwin.btn_search_onclick();
};
scwin.btn_search_onclick = function (e) {
  com.sbm.execute($p, sbm_getPartnerAuthorityList);
};
scwin.btn_cancel_onclick = function (e) {
  com.win.closePopup($p);
};
scwin.btn_save_onclick = function (e) {
  var memberNm = inp_memberNm.getValue();
  var phoneNo = inp_phoneNo.getValue();
  var authorityCd = dlt_partnerAuthority.getCellData(dlt_partnerAuthority.getRowPosition(), "authorityCd");

  // 휴대폰 번호 정규식 패턴
  var phonePattern = /^01([0|1|6|7|8|9])-?([0-9]{3,4})-?([0-9]{4})$/;
  if (com.util.isEmpty($p, authorityCd)) {
    com.win.alert($p, "대리점 권한을 선택하세요");
    return;
  } else if (com.util.isEmpty($p, memberNm)) {
    com.win.alert($p, "성명을 입력하세요");
    return;
  } else if (com.util.isEmpty($p, phoneNo)) {
    com.win.alert($p, "핸드폰번호를 입력하세요");
    return;
  } else if (!phonePattern.test(phoneNo.replace(/-/g, ''))) {
    com.win.alert($p, "올바른 핸드폰번호 형식이 아닙니다");
    inp_phoneNo.focus();
    return;
  }
  dma_newPartner.set("authorityCd", authorityCd);
  com.win.closePopup($p, dma_newPartner.getJSON());
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{id:'',class:'pop_contents title-on'},E:[{T:1,N:'xf:group',A:{class:'',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',checkAllType:'false',class:'',dataList:'data:dlt_partnerAuthority',defaultCellHeight:'46',id:'grd_partnerAuthority',oddEvenColorDisplay:'false',rowMouseOver:'false',style:'min-height:100px;',visibleRowNum:'7',readOnly:'true',focusMode:'row','ev:oncellclick':''},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'80',inputType:'text',style:'',id:'column4',value:'권한코드',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'140',inputType:'text',style:'',id:'column2',value:'권한명',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'50',inputType:'text',style:'',id:'authorityCd',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'100',inputType:'text',style:'',id:'authorityNm',value:'',displayMode:'label',textAlign:'left'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'search-box1 type2',style:'',tagname:'div'},E:[{T:1,N:'xf:group',A:{class:'box',id:''},E:[{T:1,N:'w2:textbox',A:{id:'',label:'성명',style:''}},{T:1,N:'xf:group',A:{class:'inpbox',style:'',tagname:'div'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'3'}]}]},{T:1,N:'xf:input',A:{id:'inp_memberNm',placeholder:'이름을 입력하세요',ref:'data:dma_newPartner.memberNm',style:'width:100%;'}}]},{T:1,N:'w2:textbox',A:{id:'',label:'핸드폰번호',style:''}},{T:1,N:'xf:group',A:{class:'inpbox',style:'',tagname:'div'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'3'}]}]},{T:1,N:'xf:input',A:{id:'inp_phoneNo',placeholder:'핸드폰번호를 입력하세요',ref:'data:dma_newPartner.phoneNo',style:'width:100%;'}}]}]}]},{T:1,N:'xf:group',A:{class:'search-box1 type2',style:'',tagname:'div'},E:[{T:1,N:'xf:group',A:{class:'box',id:''},E:[{T:1,N:'xf:group',A:{class:'',style:'',tagname:'div'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'','ev:onclick':'scwin.btn_cancel_onclick',id:'btn_cancel',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'취소'}]}]}]},{T:1,N:'xf:group',A:{class:'',style:'',tagname:'div'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'','ev:onclick':'scwin.btn_save_onclick',id:'btn_save',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'입력완료'}]}]}]}]}]}]}]}]}]})