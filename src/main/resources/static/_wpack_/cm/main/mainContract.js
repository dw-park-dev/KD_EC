/*amd /cm/main/mainContract.xml 19536 4447349cabf9b6f16d29ad9049ec941bdb6ca78fe4564cc7b7d4eb8c1bc63abb */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_contNotice',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'fileCnt',name:'파일CNT',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardTitle',name:'제목',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardIdx',name:'idx',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardContent',name:'내용',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardRegDate',name:'등록일',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_bidNotice',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'fileCnt',name:'파일CNT',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardTitle',name:'제목',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardIdx',name:'idx',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardContent',name:'내용',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardRegDate',name:'등록일',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_contMyDoc',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'contMsgNo',name:'관리번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'contStsNm',name:'계약상태',dataType:'text'}},{T:1,N:'w2:column',A:{id:'contPartnerNm',name:'협력사명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'contSubject',name:'제목',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_contRefMyDoc',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'contMsgNo',name:'관리번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'contStsNm',name:'계약상태',dataType:'text'}},{T:1,N:'w2:column',A:{id:'contPartnerNm',name:'협력사명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'contSubject',name:'제목',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_bidMyDoc',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'bidMsgNo',name:'관리번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'bidStsNm',name:'입찰상태',dataType:'text'}},{T:1,N:'w2:column',A:{id:'bidSubject',name:'제목',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_bidRefMyDoc',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'bidMsgNo',name:'관리번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'bidStsNm',name:'입찰상태',dataType:'text'}},{T:1,N:'w2:column',A:{id:'bidSubject',name:'제목',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'loginType',name:'loginType',dataType:'text'}},{T:1,N:'w2:key',A:{id:'type',name:'type',dataType:'text'}},{T:1,N:'w2:key',A:{id:'empNo',name:'empNo',dataType:'text'}},{T:1,N:'w2:key',A:{id:'deptCd',name:'deptCd',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardType',name:'boardType',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getTop11Notice',ref:'',target:'data:json,["dlt_contNotice", "dlt_bidNotice"]',action:'/api/common/getTop11Notice',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_getTop11Notice_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getContMyDocs',ref:'',target:'data:json,["dlt_contMyDoc", "dlt_contRefMyDoc"]',action:'/api/common/getContMyDocs',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_getContMyDocs_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getBidMyDocs',ref:'',target:'data:json,["dlt_bidMyDoc", "dlt_bidRefMyDoc"]',action:'/api/common/getBidMyDocs',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_getBidMyDocs_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){// TODO: grd_bidMst 더블 클릭 시 FrmBidMasterA 파일 오픈

scwin.onpageload = function () {
  scwin.contNotice();
  scwin.bidNotice();
  scwin.contMyDocs();
  scwin.contRefDocs();
  scwin.bidMyDocs();
  scwin.bidRefDocs();
};
scwin.contNotice = function () {
  let requestData = {
    "dma_search": {
      "boardType": "AA"
    }
  };
  com.sbm.execute($p, sbm_getTop11Notice, requestData);
};
scwin.bidNotice = function () {
  let requestData = {
    "dma_search": {
      "boardType": "BB"
    }
  };
  com.sbm.execute($p, sbm_getTop11Notice, requestData);
};
scwin.contMyDocs = function () {
  let requestData = {
    "dma_search": {
      "empNo": "10220073",
      "loginType": "",
      "type": "A",
      "deptCd": "50016964" //gcm.user.deptCd
    }
  };
  com.sbm.execute($p, sbm_getContMyDocs, requestData);
};
scwin.contRefDocs = function () {
  let requestData = {
    "dma_search": {
      "empNo": "10220073",
      "loginType": "",
      "type": "B",
      "deptCd": "50016964" //gcm.user.deptCd
    }
  };
  com.sbm.execute($p, sbm_getContMyDocs, requestData);
};
scwin.bidMyDocs = function () {
  let requestData = {
    "dma_search": {
      "empNo": "10220073",
      "loginType": "",
      "type": "A",
      "deptCd": "50016964" //gcm.user.deptCd
    }
  };
  com.sbm.execute($p, sbm_getBidMyDocs, requestData);
};
scwin.bidRefDocs = function () {
  let requestData = {
    "dma_search": {
      "empNo": "10220073",
      "loginType": "",
      "type": "B",
      "deptCd": "50016964" //gcm.user.deptCd
    }
  };
  com.sbm.execute($p, sbm_getBidMyDocs, requestData);
};
scwin.setContFile = function (data, formattedData, rowIndex, colIndex) {
  let fileCnt = dlt_contNotice.getCellData(rowIndex, "fileCnt");
  let imgUrl = gcm.CONTEXT_PATH + "/cm/images/common/ico_file.svg";
  if (fileCnt > 0) {
    return "<img src='" + imgUrl + "'>";
  }
  return "";
};
scwin.setBidFile = function (data, formattedData, rowIndex, colIndex) {
  let fileCnt = dlt_bidNotice.getCellData(rowIndex, "fileCnt");
  let imgUrl = gcm.CONTEXT_PATH + "/cm/images/common/ico_file.svg";
  if (fileCnt > 0) {
    return "<img src='" + imgUrl + "'>";
  }
  return "";
};
scwin.grd_contNotice_oncelldblclick = function (row, col, colId) {
  let rowObject = this.getRowJSON(row);
  let url = "/ui/common/noticeDtl.xml";
  let options = {
    id: "NoticeInfoPopup",
    popupName: "공지사항 상세",
    width: 1040
  };
  com.win.openPopup($p, url, options, rowObject);
};
scwin.grd_contMyDoc_oncelldblclick = function (row, col, colId) {
  let rowObject = this.getRowJSON(row);
  let pageJsonArr = gcm.menuComp.getMatchedJSON("SRC_PATH", "/ui/contract/contReg.xml");
  let pageData = pageJsonArr[0];
  com.win.openMenu($p, pageData.MENU_NM, pageData.SRC_PATH, pageData.MENU_CD, rowObject, null);
};
scwin.grd_contRefDoc_oncelldblclick = function (row, col, colId) {
  let rowObject = this.getRowJSON(row);
  let pageJsonArr = gcm.menuComp.getMatchedJSON("SRC_PATH", "/ui/contract/contReg.xml");
  let pageData = pageJsonArr[0];
  com.win.openMenu($p, pageData.MENU_NM, pageData.SRC_PATH, pageData.MENU_CD, rowObject, null);
};
scwin.grd_bidNotice_oncelldblclick = function (row, col, colId) {
  let rowObject = this.getRowJSON(row);
  let url = "/ui/common/noticeDtl.xml";
  let options = {
    id: "NoticeInfoPopup",
    popupName: "공지사항 상세",
    width: 1040
  };
  com.win.openPopup($p, url, options, rowObject);
};
scwin.grd_bidMyDoc_oncelldblclick = function (row, col, colId) {
  let rowObject = this.getRowJSON(row);
  let pageJsonArr = gcm.menuComp.getMatchedJSON("SRC_PATH", "/ui/bidding/bidReg.xml");
  let pageData = pageJsonArr[0];
  com.win.openMenu($p, pageData.MENU_NM, pageData.SRC_PATH, pageData.MENU_CD, rowObject, null);
};
scwin.grd_bidRefDoc_oncelldblclick = function (row, col, colId) {
  let rowObject = this.getRowJSON(row);
  let pageJsonArr = gcm.menuComp.getMatchedJSON("SRC_PATH", "/ui/bidding/bidReg.xml");
  let pageData = pageJsonArr[0];
  com.win.openMenu($p, pageData.MENU_NM, pageData.SRC_PATH, pageData.MENU_CD, rowObject, null);
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'xf:group',A:{id:'',class:'main-contract'},E:[{T:1,N:'xf:group',A:{id:'',class:'ct-box'},E:[{T:1,N:'xf:group',A:{id:'',class:'left'},E:[{T:1,N:'w2:textbox',A:{tagname:'div',style:'',id:'',label:'전자계약 공지사항',class:'title2'}},{T:1,N:'xf:group',A:{id:'',class:'grid-box type-small'},E:[{T:1,N:'w2:gridView',A:{oddEvenColorDisplay:'false',scrollXNative:'true',rowStatusWidth:'',rowNumVisible:'false',checkReadOnlyOnCut:'',keepDefaultColumnWidth:'true',scrollByColumn:'true',adaptive:'',focusMode:'none',filterFocusMode:'',id:'grd_contNotice',autoFit:'allColumn',class:'',captionTitle:'',scrollByColumnAdaptive:'true',hideHeader:'true',useCtrlOnMultisort:'true',readOnly:'true',fixedRow:'0',rowStatusVisible:'false',tooltipDisplay:'true',dataList:'data:dlt_contNotice',style:'min-height:140px;',useCtrlKey:'false','ev:oncelldblclick':'scwin.grd_contNotice_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'700',inputType:'text',style:'',id:'column3',value:'제목',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',minWidth:'70',id:'column2',value:'첨부파일',displayMode:'label',fixColumnWidth:'true'}},{T:1,N:'w2:column',A:{width:'120',inputType:'text',style:'',minWidth:'120',id:'column1',value:'등록일',displayMode:'label',fixColumnWidth:'true'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{textAlign:'left',width:'70',inputType:'text',style:'',id:'boardTitle',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'fileYn',value:'',displayMode:'label',customFormatter:'scwin.setContFile'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'boardRegDate',value:'',displayMode:'label'}}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'right',id:'',style:''},E:[{T:1,N:'xf:group',A:{id:''},E:[{T:1,N:'w2:textbox',A:{tagname:'div',style:'',id:'',label:'내 처리문서',class:'title2'}},{T:1,N:'xf:group',A:{id:'',class:'grid-box type-small'},E:[{T:1,N:'w2:gridView',A:{oddEvenColorDisplay:'false',scrollXNative:'true',rowNumVisible:'false',rowStatusWidth:'',checkReadOnlyOnCut:'',keepDefaultColumnWidth:'true',scrollByColumn:'true',adaptive:'',focusMode:'none',filterFocusMode:'',autoFit:'allColumn',id:'grd_contMyDoc',class:'',captionTitle:'',hideHeader:'true',scrollByColumnAdaptive:'true',useCtrlOnMultisort:'true',readOnly:'true',fixedRow:'0',rowStatusVisible:'false',tooltipDisplay:'true',dataList:'data:dlt_contMyDoc',style:'min-height:140px;',useCtrlKey:'false','ev:oncelldblclick':'scwin.grd_contMyDoc_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'120',inputType:'text',style:'',id:'column3',value:'계약상태',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'700',inputType:'text',style:'',id:'column3',value:'제목',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'200',inputType:'text',minWidth:'120',style:'',id:'column1',value:'협력사명',displayMode:'label',fixColumnWidth:'true'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{textAlign:'left',width:'70',inputType:'text',style:'',id:'contStsNm',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{textAlign:'left',width:'70',inputType:'text',style:'',id:'contSubject',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'contPartnerNm',value:'',displayMode:'label'}}]}]}]}]}]},{T:1,N:'xf:group',A:{id:'',style:''},E:[{T:1,N:'w2:textbox',A:{class:'title2',id:'',label:'내 참조문서',style:'',tagname:'div'}},{T:1,N:'xf:group',A:{id:'',class:'grid-box type-small'},E:[{T:1,N:'w2:gridView',A:{oddEvenColorDisplay:'false',scrollXNative:'true',rowNumVisible:'false',rowStatusWidth:'',checkReadOnlyOnCut:'',keepDefaultColumnWidth:'true',scrollByColumn:'true',adaptive:'',focusMode:'none',filterFocusMode:'',autoFit:'allColumn',id:'grd_contRefDoc',class:'',captionTitle:'',hideHeader:'true',scrollByColumnAdaptive:'true',useCtrlOnMultisort:'true',readOnly:'true',fixedRow:'0',rowStatusVisible:'false',tooltipDisplay:'true',dataList:'data:dlt_contRefMyDoc',style:'min-height:140px;',useCtrlKey:'false','ev:oncelldblclick':'scwin.grd_contRefDoc_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'120',inputType:'text',style:'',id:'column3',value:'계약상태',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'700',inputType:'text',style:'',id:'column3',value:'제목',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'200',inputType:'text',minWidth:'120',style:'',id:'column1',value:'협력사명',displayMode:'label',fixColumnWidth:'true'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{textAlign:'left',width:'70',inputType:'text',style:'',id:'contStsNm',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{textAlign:'left',width:'70',inputType:'text',style:'',id:'contSubject',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'contPartnerNm',value:'',displayMode:'label'}}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'ct-box',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'left',id:''},E:[{T:1,N:'w2:textbox',A:{class:'title2',id:'',label:'전자입찰 공지사항',style:'',tagname:'div'}},{T:1,N:'xf:group',A:{class:'grid-box type-small',id:''},E:[{T:1,N:'w2:gridView',A:{adaptive:'',autoFit:'allColumn',captionTitle:'',checkReadOnlyOnCut:'',class:'',dataList:'data:dlt_bidNotice',filterFocusMode:'',fixedRow:'0',focusMode:'none',hideHeader:'true',id:'grd_bidNotice',keepDefaultColumnWidth:'true',oddEvenColorDisplay:'false',readOnly:'true',rowNumVisible:'false',rowStatusVisible:'false',rowStatusWidth:'',scrollByColumn:'true',scrollByColumnAdaptive:'true',scrollXNative:'true',style:'min-height:140px;',tooltipDisplay:'true',useCtrlKey:'false',useCtrlOnMultisort:'true','ev:oncelldblclick':'scwin.grd_bidNotice_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{id:'caption1',style:'',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'700',inputType:'text',style:'',id:'column3',value:'제목',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',minWidth:'70',id:'column2',value:'첨부파일',displayMode:'label',fixColumnWidth:'true'}},{T:1,N:'w2:column',A:{width:'120',inputType:'text',style:'',minWidth:'120',id:'column1',value:'등록일',displayMode:'label',fixColumnWidth:'true'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{textAlign:'left',width:'70',inputType:'text',style:'',id:'boardTitle',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'fileYn',value:'',displayMode:'label',customFormatter:'scwin.setBidFile'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'boardRegDate',value:'',displayMode:'label'}}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'right',id:'',style:''},E:[{T:1,N:'xf:group',A:{id:''},E:[{T:1,N:'w2:textbox',A:{class:'title2',id:'',label:'내 처리문서',style:'',tagname:'div'}},{T:1,N:'xf:group',A:{class:'grid-box type-small',id:''},E:[{T:1,N:'w2:gridView',A:{adaptive:'',autoFit:'allColumn',captionTitle:'',checkReadOnlyOnCut:'',class:'',dataList:'data:dlt_bidMyDoc',filterFocusMode:'',fixedRow:'0',focusMode:'none',hideHeader:'true',id:'grd_bidMyDoc',keepDefaultColumnWidth:'true',oddEvenColorDisplay:'false',readOnly:'true',rowNumVisible:'false',rowStatusVisible:'false',rowStatusWidth:'',scrollByColumn:'true',scrollByColumnAdaptive:'true',scrollXNative:'true',style:'min-height:140px;',tooltipDisplay:'true',useCtrlKey:'false',useCtrlOnMultisort:'true','ev:oncelldblclick':'scwin.grd_bidMyDoc_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{id:'caption1',style:'',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'120',inputType:'text',style:'',id:'column3',value:'제목',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'500',inputType:'text',style:'',id:'column3',value:'제목',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{textAlign:'left',width:'70',inputType:'text',style:'',id:'bidStsNm',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{textAlign:'left',width:'70',inputType:'text',style:'',id:'bidSubject',value:'',displayMode:'label'}}]}]}]}]}]},{T:1,N:'xf:group',A:{id:'',style:''},E:[{T:1,N:'w2:textbox',A:{class:'title2',id:'',label:'내 참조문서',style:'',tagname:'div'}},{T:1,N:'xf:group',A:{class:'grid-box type-small',id:''},E:[{T:1,N:'w2:gridView',A:{adaptive:'',autoFit:'allColumn',captionTitle:'',checkReadOnlyOnCut:'',class:'',dataList:'data:dlt_bidRefMyDoc',filterFocusMode:'',fixedRow:'0',focusMode:'none',hideHeader:'true',id:'grd_bidRefDoc',keepDefaultColumnWidth:'true',oddEvenColorDisplay:'false',readOnly:'true',rowNumVisible:'false',rowStatusVisible:'false',rowStatusWidth:'',scrollByColumn:'true',scrollByColumnAdaptive:'true',scrollXNative:'true',style:'min-height:140px;',tooltipDisplay:'true',useCtrlKey:'false',useCtrlOnMultisort:'true','ev:oncelldblclick':'scwin.grd_bidRefDoc_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{id:'caption1',style:'',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'120',inputType:'text',style:'',id:'column3',value:'제목',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'500',inputType:'text',style:'',id:'column3',value:'제목',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{textAlign:'left',width:'70',inputType:'text',style:'',id:'bidStsNm',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{textAlign:'left',width:'70',inputType:'text',style:'',id:'bidSubject',value:'',displayMode:'label'}}]}]}]}]}]}]}]}]}]}]}]}]})