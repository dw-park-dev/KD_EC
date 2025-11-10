/*amd /ui/contPop/partnerInfoPopup.xml 8935 e2f099be2b39b0d09e5479b74c85ae14f6d29fe100f8aa8e4154f3cd802c0066 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{id:'dlt_partner',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'partnerId',name:'파트너 ID',dataType:'text'}},{T:1,N:'w2:column',A:{id:'formatPartnerId',name:'파트너 ID',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerClass',name:'파트너 등급',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerClassNm',name:'파트너 등급명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerNm',name:'파트너명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerNm2',name:'파트너명2',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerAddr',name:'파트너 주소',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerZip',name:'우편번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerRep',name:'대표자명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerBizNo',name:'사업자 등록번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerBizNm',name:'업태',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerTel',name:'파트너 전화번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerHp',name:'파트너 휴대전화번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerFax',name:'파트너 팩스번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerEmail',name:'파트너 이메일',dataType:'text'}},{T:1,N:'w2:column',A:{id:'useYn',name:'사용 여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'modEmpNo',name:'수정자 ID',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerKdGrp',name:'파트너 KD 그룹',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerVkGrp',name:'파트너 VK 그룹',dataType:'text'}},{T:1,N:'w2:column',A:{id:'delYn',name:'삭제',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'partnerId',name:'파트너',dataType:'text'}},{T:1,N:'w2:key',A:{id:'partnerNm',name:'파트너명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'partnerClass',name:'계약업무',dataType:'text'}},{T:1,N:'w2:key',A:{id:'currentPage',name:'현재페이지',dataType:'text'}},{T:1,N:'w2:key',A:{id:'pageSize',name:'페이지출력개수',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_totalCnt'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'totalCnt',name:'총개수',dataType:'number'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getPartnerList',ref:'data:json,dma_search',target:'data:json,["dlt_partner", "dma_totalCnt"]',action:'/api/common/getPartnerList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getPartnerList_submitdone',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.search = true;
scwin.param = com.data.getParameter($p);

/**
  * 초기 스크립트 수행 함수 정의
  */
scwin.onpageload = function () {
  dma_search.set("currentPage", 1);
  dma_search.set("pageSize", 10);
  if (scwin.param.data != null) {
    dma_search.setJSON(scwin.param.data);
    scwin.btn_search_onclick();
  }
  com.win.setEnterKeyEvent($p, tbl_search, scwin.btn_search_onclick);
};

/**
 * 화면 초기화 데이터가 모두 로딩되면 발생하는 이벤트
 */
scwin.ondataload = function () {};
scwin.btn_search_onclick = function () {
  scwin.search = true;
  com.sbm.execute($p, sbm_getPartnerList);
};
scwin.sbm_getPartnerList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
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
scwin.grd_partner_oncelldblclick = function (row, col, colId) {
  com.win.closePopup($p, this.getRowJSON(row));
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{id:'',class:'pop_contents title-on'},E:[{T:1,N:'xf:group',A:{id:'tbl_search',style:'',tagname:'div',class:'search-box1'},E:[{T:1,N:'xf:group',A:{id:'',class:'box'},E:[{T:1,N:'w2:textbox',A:{id:'',label:'협력사명',style:''}},{T:1,N:'xf:group',A:{tagname:'div',style:'flex:1;',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'3'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'empNm',ref:'data:dma_search.partnerNm'}}]},{T:1,N:'xf:group',A:{tagname:'div',style:'',class:''},E:[{T:1,N:'xf:trigger',A:{disabled:'',style:'',id:'btn_search',type:'button',class:'btn_cm sch','ev:onclick':'scwin.btn_search_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'검색'}]}]}]}]}]},{T:1,N:'w2:gridView',A:{adaptive:'',adaptiveThreshold:'',autoFit:'allColumn',autoFitMinWidth:'800',captionTitle:'',checkReadOnlyOnCut:'',class:'wq_gvw',dataList:'data:dlt_partner',id:'grd_partner',keepDefaultColumnWidth:'true',rowStatusHeaderValue:'상태',rowStatusVisible:'false',rowStatusWidth:'',scrollByColumn:'false',scrollByColumnAdaptive:'false',style:'height: 250px;',tooltipDisplay:'true','ev:oncelldblclick':'scwin.grd_partner_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'90',blockSelect:'false',displayMode:'label',id:'partnerId',inputType:'text',value:'협력사코드',dataType:'text'}},{T:1,N:'w2:column',A:{width:'90',blockSelect:'false',displayMode:'label',id:'partnerClass',inputType:'text',value:'협력사구분',dataType:'text'}},{T:1,N:'w2:column',A:{width:'200',blockSelect:'false',displayMode:'label',id:'partnerNm',inputType:'text',value:'협력사명1',dataType:'text',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'250',blockSelect:'false',displayMode:'label',id:'partnerNm2',inputType:'text',value:'협력사명2',dataType:'text',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'100',blockSelect:'false',displayMode:'label',id:'partnerBizNo',inputType:'text',value:'사업자번호',dataType:'text',textAlign:'left'}},{T:1,N:'w2:column',A:{width:'350',blockSelect:'false',displayMode:'label',id:'partnerAddr',inputType:'text',value:'주소',dataType:'text'}},{T:1,N:'w2:column',A:{width:'60',blockSelect:'false',displayMode:'label',id:'partnerRep',inputType:'text',value:'대표자',dataType:'text'}},{T:1,N:'w2:column',A:{width:'180',blockSelect:'false',displayMode:'label',id:'partnerEmail',inputType:'text',value:'E-Mail',dataType:'text'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{blockSelect:'false',id:'formatPartnerId',inputType:'text',width:'171',style:'',ignoreStatus:'true',readOnly:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerClassNm',inputType:'text',width:'171',style:'',readOnly:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerNm',inputType:'text',width:'171',style:'',textAlign:'left',readOnly:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerNm2',inputType:'text',width:'171',style:'',textAlign:'left',readOnly:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerBizNo',inputType:'text',width:'171',style:'',textAlign:'left',readOnly:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerAddr',inputType:'text',width:'171',style:'',textAlign:'left',readOnly:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerRep',inputType:'text',width:'171',style:'',readOnly:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'partnerEmail',inputType:'text',width:'171',style:'',readOnly:'true'}}]}]}]},{T:1,N:'xf:group',A:{class:'paging',id:'',style:''},E:[{T:1,N:'w2:pageList',A:{class:'wq_pglist',displayButtonType:'display',displayFormat:'#','ev:onchange':'scwin.page_list_onchange',id:'page_list',pageSize:'10',renderType:'',style:''}}]}]}]}]}]})