/*amd /ui/bidding/popup/refEmpInfoPopup.xml 6590 17b55dc9ab0d7347fa0b9942da5ccdc6a73b769c2d6cc39c817b1466707cf878 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_dept',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'deptCd',name:'부서코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deptNm',name:'부서명',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search',style:''},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'empNm',name:'사원명'}},{T:1,N:'w2:key',A:{id:'deptCd',name:'부서코드',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_empInfoList',repeatNode:'map',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'chk',name:'선택',dataType:'text'}},{T:1,N:'w2:column',A:{dataType:'text',id:'id',name:'사원번호'}},{T:1,N:'w2:column',A:{dataType:'text',id:'name',name:'사원명'}},{T:1,N:'w2:column',A:{dataType:'text',id:'deptCd',name:'부서코드'}},{T:1,N:'w2:column',A:{dataType:'text',id:'deptNm',name:'부서명'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getDeptList',ref:'data:json,dma_search',target:'data:json,dlt_dept',action:'/api/common/getDeptList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getEmpInfoList',ref:'data:json,dma_search',target:'data:json,dlt_empInfoList',action:'/api/common/getEmpInfoList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submitdone':'','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.param = com.data.getParameter($p);

/**
  * 초기 스크립트 수행 함수 정의
  */
scwin.onpageload = function () {
  if (scwin.param.data != null) {
    dma_search.setJSON(scwin.param.data);
  }
  com.sbm.execute($p, sbm_getDeptList);
};
scwin.ondataload = function () {
  com.sbm.execute($p, sbm_getEmpInfoList);
};
scwin.btn_search_onclick = function (e) {
  dlt_empInfoList.clearFilter();
  // empNm 필터
  dlt_empInfoList.setColumnFilter({
    type: 'row',
    colIndex: 'name',
    key: dma_search.get('empNm'),
    condition: 'and'
  });
  // deptCd 필터
  dlt_empInfoList.setColumnFilter({
    type: 'row',
    colIndex: 'deptCd',
    key: dma_search.get('deptCd'),
    condition: 'and'
  });
};
scwin.btn_select_onclick = function (e) {
  let checkedList = grd_empInfo.getCheckedJSON('chk');
  if (checkedList.length == 0) {
    com.win.alert($p, "선택된 데이터가 없습니다");
    return;
  }
  com.win.closePopup($p, grd_empInfo.getCheckedJSON('chk'));
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{id:'',class:'pop_contents title-on'},E:[{T:1,N:'xf:group',A:{style:'',tagname:'div',class:'search-box1'},E:[{T:1,N:'xf:group',A:{id:'',class:'box'},E:[{T:1,N:'w2:textbox',A:{id:'',label:'직원명',style:''}},{T:1,N:'xf:group',A:{tagname:'div',style:'flex:1;',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'3'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_empNm',ref:'data:dma_search.empNm'}}]},{T:1,N:'w2:textbox',A:{id:'',label:'부서',style:''}},{T:1,N:'xf:group',A:{class:'',style:'flex:1;',tagname:'div'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'3'}]}]},{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'true',chooseOptionLabel:'',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled','ev:onviewchange':'scwin.sbx_choiceBox_onviewchange',id:'sbx_dept',ref:'data:dma_search.deptCd',style:'width:100%;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_dept'},E:[{T:1,N:'xf:label',A:{ref:'deptNm'}},{T:1,N:'xf:value',A:{ref:'deptCd'}}]}]}]}]},{T:1,N:'xf:group',A:{tagname:'div',style:'',class:''},E:[{T:1,N:'xf:trigger',A:{disabled:'',style:'',id:'btn_search',type:'button',class:'btn_cm sch','ev:onclick':'scwin.btn_search_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'검색'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue sch',disabled:'',id:'btn_select',style:'',type:'button','ev:onclick':'scwin.btn_select_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'선택'}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',class:'wq_gvw',dataList:'data:dlt_empInfoList',defaultCellHeight:'46',id:'grd_empInfo',oddEvenColorDisplay:'false',rowMouseOver:'false',style:'min-height:100px;',visibleRowNum:'10',focusMode:'none','ev:oncelldblclick':'scwin.grd_empInfoList_oncelldblclick',readOnly:'true'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'checkbox',style:'',id:'column5',value:'',displayMode:'label',allOption:'true',checkboxLabel:'선택'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column4',value:'사원번호',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column3',value:'사원명',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column2',value:'부서코드',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column1',value:'부서명',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'checkbox',style:'',id:'chk',value:'',displayMode:'label',allOption:'true',checkboxLabel:'선택'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'id',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'name',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'deptCd',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'deptNm',value:'',displayMode:'label'}}]}]}]}]}]}]}]}]})