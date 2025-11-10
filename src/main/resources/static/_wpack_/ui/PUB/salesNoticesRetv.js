/*amd /ui/PUB/salesNoticesRetv.xml 16510 a168cfbb6bda5290d951487f168b04f68ca5c5e536689d59a8e1b66326f0bbbd */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'tbCd',name:'게시판코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'vendorId',name:'아이디',dataType:'text'}},{T:1,N:'w2:key',A:{id:'currentPage',name:'현재페이지',dataType:'text'}},{T:1,N:'w2:key',A:{id:'pageSize',name:'페이지개수',dataType:'text'}},{T:1,N:'w2:key',A:{id:'type',name:'검색 조건',dataType:'text'}},{T:1,N:'w2:key',A:{id:'keyword',name:'검색어',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardTitle',name:'게시판명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'seq',name:'시퀀스',dataType:'text'}},{T:1,N:'w2:key',A:{id:'replyYn',name:'댓글 유무',dataType:'text'}},{T:1,N:'w2:key',A:{id:'fileYn',name:'첨부파일 유무',dataType:'text'}},{T:1,N:'w2:key',A:{id:'receptionYn',name:'수신 유무',dataType:'text'}},{T:1,N:'w2:key',A:{id:'catnYn',name:'카테고리 유무',dataType:'text'}},{T:1,N:'w2:key',A:{id:'fromDate',name:'시작일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'toDate',name:'종료일',dataType:'text'}}]},{T:1,N:'w2:data'}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_boardFileList',repeatNode:'map',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'seq',name:'시퀀스',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardNo',name:'게시판번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'fcapname',name:'파일명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'saveDate',name:'저장날짜',dataType:'text'}}]},{T:1,N:'w2:data',E:[{T:1,N:'w2:row',E:[{T:1,N:'seq',E:[{T:4,cdata:'1'}]},{T:1,N:'boardNo',E:[{T:4,cdata:'2'}]},{T:1,N:'fcapname',E:[{T:4,cdata:'3'}]},{T:1,N:'saveDate',E:[{T:4,cdata:'4'}]}]}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_boardDetail'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'no',name:'NO.',dataType:'text'}},{T:1,N:'w2:key',A:{id:'replyCnt',name:'댓글수',dataType:'text'}},{T:1,N:'w2:key',A:{id:'viewCnt',name:'조회수',dataType:'text'}},{T:1,N:'w2:key',A:{id:'fileCnt',name:'파일수',dataType:'text'}},{T:1,N:'w2:key',A:{id:'seq',name:'SEQ',dataType:'text'}},{T:1,N:'w2:key',A:{id:'sortl',name:'SORTL',dataType:'text'}},{T:1,N:'w2:key',A:{id:'content',name:'내용',dataType:'text'}},{T:1,N:'w2:key',A:{id:'userId',name:'USERID',dataType:'text'}},{T:1,N:'w2:key',A:{id:'vendorId',name:'VENDOR_ID',dataType:'text'}},{T:1,N:'w2:key',A:{id:'tbCd',name:'TB_CD',dataType:'text'}},{T:1,N:'w2:key',A:{id:'catnTitle',name:'카테고리명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'title',name:'제목',dataType:'text'}},{T:1,N:'w2:key',A:{id:'agency',name:'이름',dataType:'text'}},{T:1,N:'w2:key',A:{id:'writeDay',name:'작성일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nicon',name:'신규여부',dataType:'text'}}]},{T:1,N:'w2:data'}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_boardRelpyList',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'seq',name:'시퀀스',dataType:'text'}},{T:1,N:'w2:column',A:{id:'content',name:'내용',dataType:'text'}},{T:1,N:'w2:column',A:{id:'userId',name:'사용자ID',dataType:'text'}},{T:1,N:'w2:column',A:{id:'name',name:'사용자명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'writeDay',name:'작성일',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_boardPrevNext'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'preNo',name:'이전글번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'prevSeq',name:'이전글순번',dataType:'text'}},{T:1,N:'w2:key',A:{id:'prevTitle',name:'이전글제목',dataType:'text'}},{T:1,N:'w2:key',A:{id:'prewAgency',name:'이전글기관',dataType:'text'}},{T:1,N:'w2:key',A:{id:'prevWriteAgency',name:'이전글작성일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextNo',name:'다음글번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextSeq',name:'다음글순번',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextTitle',name:'다음글제목',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextAgency',name:'다음글기관',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextWriteDay',name:'다음글작성일',dataType:'text'}}]},{T:1,N:'w2:data',E:[{T:1,N:'preNo',E:[{T:4,cdata:'잘 해결되었습니다 감사합니다.'}]},{T:1,N:'prevSeq',E:[{T:4,cdata:'대구북구대리점'}]},{T:1,N:'prevTitle',E:[{T:4,cdata:'수정'}]},{T:1,N:'prewAgency',E:[{T:4,cdata:'삭제'}]},{T:1,N:'prevWriteAgency',E:[{T:4,cdata:'2024-02-02 12:00:00'}]}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_boardReceptionList',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'seq',name:'수신리스트의 고유식별번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'mandt',name:'클라이언트ID',dataType:'text'}},{T:1,N:'w2:column',A:{id:'tbCd',name:'테이블코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'boardNo',name:'게시글번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'vendorId',name:'공급업체ID',dataType:'text'}},{T:1,N:'w2:column',A:{id:'receptionDay',name:'수신일자',dataType:'text'}},{T:1,N:'w2:column',A:{id:'receptionFlag',name:'수신여부플래그',dataType:'text'}},{T:1,N:'w2:column',A:{id:'sortl',name:'고객단축명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'isCard',name:'카드사용여부',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_boardDtl',ref:'data:json,dma_search',target:'data:json,["dma_boardDetail","dlt_boardFileList","dlt_boardRelpyList","dma_boardPrevNext","dlt_boardReceptionList"]',action:'/board/getBoardDetail',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중입니다.','ev:submit':'','ev:submitdone':'scwin.sbm_boardDtl_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){/**
 * 초기 스크립트 수행 함수 정의
 */
scwin.onpageload = function () {
  scwin.param = com.data.getParameter($p);
  dma_search.setJSON(scwin.param);

  // 사용 안하는 영역 hide
  if (dma_search.get("replyYn") != "Y") {
    $p.getComponentById("grp_reply").hide();
  }
  if (dma_search.get("receptionYn") != "Y") {
    $p.getComponentById("btn_reception").hide();
  }
  if (dma_search.get("fileYn") != "Y") {
    $p.getComponentById("grp_fileList").hide();
  }
  if (dma_search.get("catnYn") != "Y") {
    $p.getComponentById("lbl_catn").hide();
  }
  com.sbm.execute($p, sbm_boardDtl);
};

/**
 * 닫기
 */
scwin.btn_close_onclick = function (e) {
  com.win.closePopup($p);
};

/**
 * 상세 콜백
 */
scwin.sbm_boardDtl_submitdone = function (e) {
  if (dlt_boardFileList.getRowCount() == 0) {
    $p.getComponentById("grp_fileList").hide();
  }
  if (dma_search.get("replyYn") == "Y") {
    var replyCnt = dlt_boardReplyList.getRowCount();
    if (0 < replyCnt) {
      for (var i = 0; i < replyCnt; i++) {
        scwin.setReply(i);
      }
    }
  }
  lbl_replyCnt.setValue(dlt_boardReplyList.getRowCount());
  if (dma_boardPrevNext.get("prevSeq") == "") {
    lbl_prevTitleDiv.hide();
    lbl_prevTitleEm.show();
  } else {
    lbl_prevTitleDiv.show();
    lbl_prevTitleEm.hide();
  }
  if (dma_boardPrevNext.get("nextSeq") == "") {
    lbl_nextTitleDiv.hide();
    lbl_nextTitleEm.show();
  } else {
    lbl_nextTitleDiv.show();
    lbl_nextTitleEm.hide();
  }
};

/**
 * 이전글 클릭 시
 */
scwin.dl_prev_onclick = function (e) {
  if (dma_boardPrevNext.get("prevSeq") == "") {
    // 이전 글이 없습니다.
  } else {
    dma_search.set("seq", dma_boardPrevNext.get("prevSeq"));
    com.sbm.execute($p, sbm_boardDtl);
  }
};

/**
 * 다음글 클릭 시 
 */
scwin.dl_next_onclick = function (e) {
  if (dma_boardPrevNext.get("nextSeq") == "") {
    // 다음 글이 없습니다.
  } else {
    dma_search.set("seq", dma_boardPrevNext.get("nextSeq"));
    com.sbm.execute($p, sbm_boardDtl);
  }
};
}}}]},{T:1,N:'style',A:{type:'text/css'},E:[{T:4,cdata:'.right-type div{background:#f2f2f2!important}'}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'pop_contents',id:'',style:''},E:[{T:1,N:'xf:group',A:{id:'',class:'popup-head'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'title'},E:[{T:1,N:'xf:group',A:{id:'',class:'tit'},E:[{T:1,N:'w2:textbox',A:{tagname:'strong',style:'',id:'',label:'영업공지(상세)',ref:'data:dma_search.boardTitle'}}]}]},{T:1,N:'xf:group',A:{class:'',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn-popup-close',id:'btn_close',style:'',type:'button','ev:onclick':'scwin.btn_close_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'닫기'}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'board-head'},E:[{T:1,N:'w2:textbox',A:{tagname:'p',style:'',id:'',label:'작성자',class:'label3',ref:'data:dma_boardDetail.agency'}},{T:1,N:'w2:textbox',A:{class:'label3',id:'lbl_catn',label:'카테고리',ref:'data:dma_boardDetail.catnTitle',style:'min-width:1px;',tagname:'p'}},{T:1,N:'w2:textbox',A:{tagname:'h2',style:'',id:'',label:'제목',class:'subj',ref:'data:dma_boardDetail.title'}},{T:1,N:'xf:group',A:{id:'',class:'etc'},E:[{T:1,N:'xf:group',A:{id:'',class:'left'},E:[{T:1,N:'xf:group',A:{id:'',class:'',tagname:'div'},E:[{T:1,N:'w2:textbox',A:{id:'',label:'등록일',style:'',tagname:'span'}},{T:1,N:'w2:textbox',A:{id:'',label:'2025-12-12',style:'',tagname:'span',ref:'data:dma_boardDetail.writeDay'}}]},{T:1,N:'xf:group',A:{class:'',id:'',tagname:'div',style:''},E:[{T:1,N:'w2:textbox',A:{id:'',label:'조회수',style:'',tagname:'span'}},{T:1,N:'w2:textbox',A:{id:'',label:'12,521',style:'',tagname:'span',ref:'data:dma_boardDetail.viewCnt'}}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'right'},E:[{T:1,N:'xf:trigger',A:{style:'',id:'btn_reception',type:'button',class:'btn-rc','ev:onclick':'scwin.btn_trigger1_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'수신내역'}]}]},{T:1,N:'xf:trigger',A:{style:'',id:'',type:'button',class:'btn-print'},E:[{T:1,N:'xf:label'}]}]}]}]},{T:1,N:'xf:group',A:{tagname:'div',style:'',class:'board-view'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'4'}]}]},{T:1,N:'w2:textbox',A:{id:'',label:'내용',style:'margin-bottom:30px;',ref:'data:dma_boardDetail.content',tagname:'div',escape:'false'}},{T:1,N:'xf:group',A:{class:'file-list list',id:'grp_fileList',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',checkAllType:'false',dataList:'data:dma_boardDetail',defaultCellHeight:'20',id:'',style:'min-height:50px;',visibleRowNum:'3',hideHeader:'true',oddEvenColorDisplay:'false',rowMouseOver:'false',focusMode:'none'},E:[{T:1,N:'w2:caption',A:{id:'caption3',style:'',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{id:'header3',style:''},E:[{T:1,N:'w2:row',A:{id:'row5',style:''},E:[{T:1,N:'w2:column',A:{displayMode:'label',id:'column22',inputType:'text',style:'',value:'파일확장자',width:'40',fixColumnWidth:'true',minWidth:'40'}},{T:1,N:'w2:column',A:{displayMode:'label',id:'column21',inputType:'text',style:'',value:'파일명',width:'70'}}]}]},{T:1,N:'w2:gBody',A:{id:'gBody3',style:''},E:[{T:1,N:'w2:row',A:{id:'row6',style:''},E:[{T:1,N:'w2:column',A:{displayMode:'label',expression:'scwin.fn_displayFile(rowIndex())',id:'col1',inputType:'expression',readOnly:'true',style:'',value:'',width:'70'}},{T:1,N:'w2:column',A:{displayMode:'label',id:'col2',inputType:'expression',style:'',value:'',width:'70',textAlign:'left',readOnly:'true',expression:'scwin.fn_setFcapname(rowIndex())'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'replay-area',style:'',id:'grp_reply'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'4'}]}]},{T:1,N:'xf:group',A:{id:'',class:'title'},E:[{T:1,N:'w2:textbox',A:{style:'',id:'',label:'댓글 수'}},{T:1,N:'w2:textbox',A:{id:'lbl_replyCnt',label:'0',style:'',tagname:'strong'}}]},{T:1,N:'w2:gridView',A:{checkAllType:'false',id:'',style:'min-height:60px;',dataList:'data:dma_boardPrevNext',class:'grid-replay',hideHeader:'true',rowMouseOver:'false',resize:'false',oddEvenColorDisplay:'false',focusMode:'none',visibleRowNum:'all',autoFit:'allColumn',readOnly:'true'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{inputType:'text',style:'',id:'column5',value:'내용',displayMode:'label',width:'400'}},{T:1,N:'w2:column',A:{width:'60',inputType:'text',style:'',id:'column3',value:'수정',displayMode:'label',fixColumnWidth:'true',minWidth:'60'}},{T:1,N:'w2:column',A:{width:'60',inputType:'text',style:'',id:'column2',value:'삭제',displayMode:'label',fixColumnWidth:'true',minWidth:'60'}},{T:1,N:'w2:column',A:{width:'120',inputType:'text',style:'',id:'column4',value:'지점',displayMode:'label',fixColumnWidth:'true',minWidth:'120'}},{T:1,N:'w2:column',A:{width:'140',inputType:'text',style:'',id:'column1',value:'날짜',displayMode:'label',fixColumnWidth:'true',minWidth:'140'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{inputType:'textarea',style:'font-size:15px;',id:'content',value:'',displayMode:'label',textAlign:'left',width:'462',escape:'false',displayType:'all'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col3',value:'수정',displayMode:'label',class:'btn-td first'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col4',value:'삭제',displayMode:'label',class:'btn-td last'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'font-weight:500;',id:'col2',value:'',displayMode:'label',class:'txt-gray2'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'col5',value:'',displayMode:'label',class:'txt-gray2'}}]}]}]},{T:1,N:'xf:group',A:{class:'',id:'',style:'',tagname:'ul'}},{T:1,N:'xf:group',A:{id:'',class:'write-box'},E:[{T:1,N:'xf:textarea',A:{id:'',style:'width:100%;height:40px;',placeholder:'댓글을 작성해주세요'}},{T:1,N:'w2:button',A:{style:'width: 80px;',id:'',class:'btn_cm',label:'등록'}}]}]}]},{T:1,N:'xf:group',A:{class:'board-foot',id:'',style:''},E:[{T:1,N:'xf:group',A:{id:'dl_next',class:'',tagname:'dl','ev:onclick':'scwin.dl_next_onclick'},E:[{T:1,N:'xf:group',A:{id:'',tagname:'dt'},E:[{T:1,N:'w2:textbox',A:{style:'',id:'',label:'다음글',tagname:'span'}}]},{T:1,N:'xf:group',A:{id:'',style:'',tagname:'dd'},E:[{T:1,N:'xf:group',A:{id:'',style:''},E:[{T:1,N:'w2:textbox',A:{id:'lbl_nextTitleDiv',label:'다음 글이 없습니다.',ref:'data:dma_boardPrevNext.nextTitle',style:'',tagname:'div','ev:onclick':'scwin.lbl_nextTitleDiv_onclick'}},{T:1,N:'w2:textbox',A:{id:'lbl_nextTitleEm',label:'다음 글이 없습니다.',ref:'data:dma_boardPrevNext.nextTitle',style:'',tagname:'em'}}]},{T:1,N:'w2:textbox',A:{class:'date',id:'',label:'2025-12-12',ref:'data:dma_boardPrevNext.nextWriteDay',style:''}}]}]},{T:1,N:'xf:group',A:{class:'',id:'dl_prev',style:'',tagname:'dl','ev:onclick':'scwin.dl_prev_onclick'},E:[{T:1,N:'xf:group',A:{id:'',tagname:'dt'},E:[{T:1,N:'w2:textbox',A:{id:'',label:'이전글',style:'',tagname:'span'}}]},{T:1,N:'xf:group',A:{id:'',style:'',tagname:'dd'},E:[{T:1,N:'xf:group',A:{id:'',style:''},E:[{T:1,N:'w2:textbox',A:{id:'lbl_prevTitleDiv',label:'이전 글이 없습니다.',ref:'data:dma_boardPrevNext.prevTitle',style:'',tagname:'div','ev:onclick':'scwin.lbl_prevTitleDiv_onclick'}},{T:1,N:'w2:textbox',A:{id:'lbl_prevTitleEm',label:'이전 글이 없습니다.',ref:'data:dma_boardPrevNext.prevTitle',style:'',tagname:'em'}}]},{T:1,N:'w2:textbox',A:{id:'',label:'2025-12-12',style:'',class:'date',ref:'data:dma_boardPrevNext.nextWriteDay'}}]}]}]},{T:1,N:'xf:group',A:{class:'btn-area right',id:'',style:'margin-bottom:40px;'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-gray2 ',id:'',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'삭제'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue ',id:'',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'수정'}]}]}]}]}]}]}]})