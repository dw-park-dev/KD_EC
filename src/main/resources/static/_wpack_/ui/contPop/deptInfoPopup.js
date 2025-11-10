/*amd /ui/contPop/deptInfoPopup.xml 5222 2dddc67ea28b0aea67736765bb2d5a00a3a0dab5d9352837874526ed7c126a6e */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_dept',repeatNode:'map',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'chkYn',name:'chkYn'}},{T:1,N:'w2:column',A:{dataType:'text',id:'deptCd',name:'부서코드'}},{T:1,N:'w2:column',A:{dataType:'text',id:'deptNm',name:'부서명'}},{T:1,N:'w2:column',A:{dataType:'text',id:'companyNm',name:'회사명'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search',style:''},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'deptNm',name:'부서명'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getDeptList',ref:'data:json,dma_search',target:'data:json,dlt_dept',action:'/api/common/getDeptList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_getDeptList_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.param = com.data.getParameter($p);

/**
  * 초기 스크립트 수행 함수 정의
  */
scwin.onpageload = function () {
  if (scwin.param.data != null) {
    dma_search.setJSON(scwin.param.data);
  }
  if (scwin.param.data.type != null && scwin.param.data.type == 'multi') {
    grd_dept.setColumnVisible("chk", true);
    grd_dept.setColumnVisible("chkYn", true);
  } else {
    btn_choose.hide();
    grd_dept.setColumnVisible("chk", false);
    grd_dept.setColumnVisible("chkYn", false);
  }
  scwin.btn_search_onclick();
  com.win.setEnterKeyEvent($p, tbl_search, scwin.btn_search_onclick);
};
scwin.btn_search_onclick = function (e) {
  com.sbm.execute($p, sbm_getDeptList);
};
scwin.btn_choose_onclick = function (e) {
  let selectedJson = grd_dept.getCheckedJSON("chkYn");
  console.log(selectedJson);
  if (selectedJson.length > 0) {
    com.win.closePopup($p, selectedJson);
  } else {
    com.win.alert($p, "선택된 부서가 없습니다");
  }
};
scwin.grd_dept_oncelldblclick = function (row, col, colId) {
  com.win.closePopup($p, this.getRowJSON(row));
};
scwin.sbm_getDeptList_submitdone = function (e) {};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{id:'',class:'pop_contents title-on'},E:[{T:1,N:'xf:group',A:{id:'tbl_search',style:'',tagname:'div',class:'search-box1'},E:[{T:1,N:'xf:group',A:{id:'',class:'box'},E:[{T:1,N:'w2:textbox',A:{id:'',label:'부서명',style:''}},{T:1,N:'xf:group',A:{tagname:'div',style:'flex:1;',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'3'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'ipt_deptNm',ref:'data:dma_search.deptNm'}}]},{T:1,N:'xf:group',A:{tagname:'div',style:'',class:'flex gap10'},E:[{T:1,N:'xf:trigger',A:{disabled:'',style:'',id:'btn_search',type:'button',class:'btn_cm sch','ev:onclick':'scwin.btn_search_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'검색'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue',id:'btn_choose',style:'',type:'button','ev:onclick':'scwin.btn_choose_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'선택'}]}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'div_choose',class:'dfbox'}},{T:1,N:'xf:group',A:{class:'',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',checkAllType:'false',class:'wq_gvw',dataList:'data:dlt_dept',defaultCellHeight:'46',id:'grd_dept',oddEvenColorDisplay:'false',rowMouseOver:'false',style:'min-height:100px;',visibleRowNum:'10',readOnly:'true',focusMode:'none','ev:oncelldblclick':'scwin.grd_dept_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'20',inputType:'text',id:'chk',value:'선택',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column2',value:'부서코드',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column4',value:'부서명',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column4',value:'회사명',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'5',inputType:'checkbox',id:'chkYn',value:'',displayMode:'label',checkboxLabel:'선택',readOnly:'false',allOption:'true',trueValue:'Y',falseValue:'N'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'deptCd',value:'',displayMode:'label',readOnly:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'deptNm',value:'',displayMode:'label',readOnly:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'companyNm',value:'',displayMode:'label',readOnly:'true'}}]}]}]}]}]}]}]}]})