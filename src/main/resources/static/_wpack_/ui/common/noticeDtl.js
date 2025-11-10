/*amd /ui/common/noticeDtl.xml 15724 52684fd3e762abd5e16a0015535db4b2456e48d2f7e510b8e3404d038c8f6fa3 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_notice'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'boardIdx',name:'boardIdx',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardType',name:'공지유형',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardTitle',name:'제목',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardContent',name:'내용',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardWriter',name:'작성자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardRegDate',name:'등록일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardModDate',name:'수정일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'fileCnt',name:'첨부파일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'prevIdx',name:'이전글번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'prevSeq',name:'이전글순번',dataType:'text'}},{T:1,N:'w2:key',A:{id:'prevTitle',name:'이전글제목',dataType:'text'}},{T:1,N:'w2:key',A:{id:'prevCreateDate',name:'이전글작성일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextIdx',name:'다음글번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextSeq',name:'다음글순번',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextTitle',name:'다음글제목',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextCreateDate',name:'다음글작성일',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_file',repeatNode:'map',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'clsfct1',name:'boardIdx',dataType:'text'}},{T:1,N:'w2:column',A:{id:'clsfct2',name:'',dataType:'text'}},{T:1,N:'w2:column',A:{id:'clsfct3',name:'',dataType:'text'}},{T:1,N:'w2:column',A:{id:'classType',name:'유형(전자계약AA/전자입찰BB/공지사항CC)',dataType:'text'}},{T:1,N:'w2:column',A:{id:'psnr',name:'psnr',dataType:'text'}},{T:1,N:'w2:column',A:{id:'floc',name:'저장위치',dataType:'text'}},{T:1,N:'w2:column',A:{id:'fname',name:'파일명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deleteYn',name:'삭제여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'createDate',name:'등록일',dataType:'text'}},{T:1,N:'w2:column',A:{id:'checkYn',name:'checkYn',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'boardIdx',name:'boardIdx',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardType',name:'공지유형',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_fileSearch'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'clsfct1',name:'clsfct1',dataType:'text'}},{T:1,N:'w2:key',A:{id:'clsfct2',name:'clsfct2',dataType:'text'}},{T:1,N:'w2:key',A:{id:'clsfct3',name:'clsfct2',dataType:'text'}},{T:1,N:'w2:key',A:{id:'classType',name:'classType',dataType:'text'}},{T:1,N:'w2:key',A:{id:'psnr',name:'psnr',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_noticePrevNext'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'preIdx',name:'이전글번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'prevSeq',name:'이전글순번',dataType:'text'}},{T:1,N:'w2:key',A:{id:'prevTitle',name:'이전글제목',dataType:'text'}},{T:1,N:'w2:key',A:{id:'prevCreateDate',name:'이전글작성일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextIdx',name:'다음글번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextSeq',name:'다음글순번',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextTitle',name:'다음글제목',dataType:'text'}},{T:1,N:'w2:key',A:{id:'nextCreateDate',name:'다음글작성일',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getNoticeDtl',ref:'data:json,dma_search',target:'data:json,dma_notice',action:'/api/common/getNoticeDtl',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중입니다.','ev:submit':'','ev:submitdone':'scwin.sbm_getNoticeDtl_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getFileList',ref:'data:json,dma_fileSearch',target:'data:json,dlt_file',action:'/api/file/getFileList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중입니다.','ev:submit':'','ev:submitdone':'scwin.sbm_getFileList_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveNoticeDelete',ref:'data:json,dma_notice',target:'',action:'/api/common/saveNoticeDelete',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_saveNoticeDelete_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.param = com.data.getParameter($p);
/**
 * 초기 스크립트 수행 함수 정의
 */
scwin.onpageload = function () {
  console.log(scwin.param);
  dma_search.setJSON(scwin.param.data);
  com.sbm.execute($p, sbm_getNoticeDtl);

  // TODO: pdw 공지사항 수정버튼 gcm.user.kdEmpYn == "Y" 여부
};
scwin.sbm_getNoticeDtl_submitdone = function (e) {
  if (com.util.isEmpty($p, dma_notice.get("prevSeq"))) {
    txt_prevTitleDiv.hide();
    txt_prevTitleEm.show();
  } else {
    txt_prevTitleDiv.show();
    txt_prevTitleEm.hide();
  }
  if (com.util.isEmpty($p, dma_notice.get("nextSeq"))) {
    txt_nextTitleDiv.hide();
    txt_nextTitleEm.show();
  } else {
    txt_nextTitleDiv.show();
    txt_nextTitleEm.hide();
  }
  if (dma_notice.get("boardType") == "AA") {
    txt_type.setValue("전자계약");
  } else {
    txt_type.setValue("전자입찰");
  }

  // TODO: 관리자 권한이 따로 있으면 관리자 권한 시 수정/삭제 버튼 보이도록 수정하기
  if (dma_notice.get("boardWriter") == gcm.user.memberId) {
    grp_btns.show("");
  } else {
    grp_btns.hide();
  }
  dma_fileSearch.set("clsfct1", dma_notice.get("boardIdx"));
  dma_fileSearch.set("classType", "CC");
  com.sbm.execute($p, sbm_getFileList);
};

/**
 * 확장자 세팅
 */
scwin.fn_displayFile = function (rowIndex) {
  var fileExtMatch = dlt_file.getCellData(rowIndex, "fname").match(/\.([0-9a-zA-Z]+)$/);
  var fileExt = fileExtMatch ? fileExtMatch[1] : ""; // 확장자만 추출
  var fileImage = "<img src='/cm/images/common/ico_file_etc.svg'>"; // 기본 아이콘
  if (fileExt === "xls" || fileExt === "xlsx") {
    fileImage = "<img src='/cm/images/common/ico_file_excel.svg'>";
  } else if (fileExt === "ppt" || fileExt === "pptx") {
    fileImage = "<img src='/cm/images/common/ico_file_ppt.svg'>";
  } else if (fileExt === "pdf") {
    fileImage = "<img src='/cm/images/common/ico_file_pdf.svg'>";
  } else if (fileExt === "png") {
    fileImage = "<img src='/cm/images/common/ico_file_png.svg'>";
  } else if (fileExt === "jpg") {
    fileImage = "<img src='/cm/images/common/ico_file_jpg.svg'>";
  } else if (fileExt === "doc" || fileExt === "docx") {
    fileImage = "<img src='/cm/images/common/ico_file_word.svg'>";
  } else if (fileExt === "hwp") {
    fileImage = "<img src='/cm/images/common/ico_file_hwp.svg'>";
  } else if (fileExt === "zip" || fileExt === "rar" || fileExt === "7z" || fileExt === "egg") {
    fileImage = "<img src='/cm/images/common/ico_file_zip.svg'>";
  }
  return fileImage;
};
scwin.btn_trigger1_onclick = function (e) {
  com.win.closePopup($p);
};

//이전글 클릭
scwin.div_prev_onclick = function (e) {
  if (dma_notice.get("prevSeq") != "") {
    dma_search.set("boardIdx", dma_notice.get("prevIdx"));
    com.sbm.execute($p, sbm_getNoticeDtl);
  }
};

//다음글 클릭
scwin.div_next_onclick = function (e) {
  if (dma_notice.get("nextSeq") != "") {
    dma_search.set("boardIdx", dma_notice.get("nextIdx"));
    com.sbm.execute($p, sbm_getNoticeDtl);
  }
};

// 그리드 더블클릭이벤트 (파일다운로드)
scwin.grd_file_oncelldblclick = function (row, col, colId) {
  let rowObject = this.getRowJSON(row);
  if (rowObject.floc && rowObject.fname) {
    let downloadUrl = gcm.CONTEXT_PATH + "/api/file/download" + "?filePath=" + encodeURIComponent(rowObject.floc) + "&fileName=" + encodeURIComponent(rowObject.fname);

    // 새 창에서 다운로드
    window.open(downloadUrl, '_blank');
  } else {
    com.win.alert($p, "파일 정보가 올바르지 않습니다.");
  }
};

// 공지사항 수정
scwin.btn_modify_onclick = function (e) {
  com.win.confirm($p, '수정하시겠습니까?', function (res) {
    if (res.clickValue) {
      let data = {
        boardInfo: dma_notice.getJSON(),
        fileList: dlt_file.getAllJSON()
      };
      com.win.openMenu($p, "공지사항등록", "/ui/common/noticeReg.xml", "104005000", data);
      com.win.closePopup($p);
    }
  });
};

// 공지사항 삭제
scwin.btn_delete_onclick = function (e) {
  com.win.confirm($p, '삭제하시겠습니까?', function (res) {
    if (res.clickValue) {
      com.sbm.execute($p, sbm_saveNoticeDelete);
    }
  });
};
scwin.sbm_saveNoticeDelete_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "삭제되었습니다.", function (e) {
      com.win.closePopup($p, 'Y');
    });
  }
};
}}}]},{T:1,N:'style',A:{type:'text/css'},E:[{T:4,cdata:'.right-type div{background:#f2f2f2!important}'}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'pop_contents',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'popup-head',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'title',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'tit',id:''},E:[{T:1,N:'w2:textbox',A:{id:'',label:'공지사항 상세',style:'',tagname:'strong'}}]}]},{T:1,N:'xf:group',A:{class:'',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn-popup-close','ev:onclick':'scwin.btn_trigger1_onclick',id:'btn_trigger1',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'닫기'}]}]}]}]},{T:1,N:'xf:group',A:{id:'',class:''},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'board-head'},E:[{T:1,N:'w2:textbox',A:{tagname:'p',ref:'',style:'',id:'txt_type',label:'',class:'label3'}},{T:1,N:'xf:group',A:{id:'',class:'etc'},E:[{T:1,N:'xf:group',A:{id:'',class:'left'},E:[{T:1,N:'w2:textbox',A:{tagname:'h2',ref:'data:dma_notice.boardTitle',style:'',id:'',label:'제목',class:'subj'}}]},{T:1,N:'xf:group',A:{id:'',class:'left'},E:[{T:1,N:'xf:group',A:{tagname:'div',id:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'작성일'}},{T:1,N:'w2:textbox',A:{tagname:'span',ref:'data:dma_notice.boardRegDate',style:'margin-left:5px;',id:'',label:'2025-12-12 12:25'}}]}]}]}]},{T:1,N:'xf:group',A:{tagname:'div',style:'',class:'board-view'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'4'}]}]},{T:1,N:'w2:textbox',A:{ref:'data:dma_notice.boardContent',tagname:'div',style:'margin-bottom:30px;',id:'',label:'안녕하십니까. 영업관리팀 입니다.<br/> 품목별 설치적합성 검사 신청 현황( 중대형보일러,  캐스케이드, NCB900,  지열히트펌프)  안내드립니다.<br/> 설치적합성 검사는 설치 품질 향상을 위해 도입된 제도로, 대리점에서 설치정보등록APP으로 현장을 등록하셔야만 센터에서 현장 확인이 가능합니다. 검사 신청률을 판매 권한 평가 요소로 활용하고 있으며, 각 품목별 검사 신청률 30% 미만시 판매 권한이 회수될 수 있기 때문에 대리점 대표님들의 &nbsp;적극적인 협조를 요청드립니다. (매년 7/1부터 1년간 누계 평가) 품목별 설치적합성 검사 신청률 및 진행 프로세스에 대해 아래 내용을 통해 확인 부탁드립니다. <br/> 프로세스에 대한 상세 내용은 별도 첨부파일을 통해 확인 바라며, 각 대리점별 현황은 지사 담당자에게 문의해주시기 바랍니다.',escape:'false'}},{T:1,N:'xf:group',A:{id:'',class:'file-list-notice'},E:[{T:1,N:'w2:textbox',A:{escape:'false',id:'',label:'첨부파일',ref:'',style:'',tagname:'div',class:'tit'}},{T:1,N:'xf:group',A:{style:'',id:'grp_fileList',class:'file-list list'},E:[{T:1,N:'w2:gridView',A:{hideHeader:'true',oddEvenColorDisplay:'false',rowMouseOver:'false',focusMode:'none',checkAllType:'false',dataList:'data:dlt_file',style:'min-height:50px;',autoFit:'allColumn',id:'grd_file',visibleRowNum:'3',defaultCellHeight:'20','ev:oncelldblclick':'scwin.grd_file_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption3',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header3'},E:[{T:1,N:'w2:row',A:{style:'',id:'row5'},E:[{T:1,N:'w2:column',A:{width:'40',inputType:'text',style:'',minWidth:'40',id:'column22',value:'파일확장자',displayMode:'label',fixColumnWidth:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column21',value:'파일명',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody3'},E:[{T:1,N:'w2:row',A:{style:'',id:'row6'},E:[{T:1,N:'w2:column',A:{expression:'scwin.fn_displayFile(rowIndex())',width:'70',inputType:'expression',readOnly:'true',style:'',id:'col1',value:'',displayMode:'label',dataType:'text'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'fname',inputType:'text',width:'100',style:'',readOnly:'true',textAlign:'left'}}]}]}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'board-foot'},E:[{T:1,N:'xf:group',A:{tagname:'dl','ev:onclick':'scwin.div_next_onclick',id:'dl_next',class:''},E:[{T:1,N:'xf:group',A:{tagname:'dt',id:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'다음글'}}]},{T:1,N:'xf:group',A:{tagname:'dd',style:'',id:''},E:[{T:1,N:'xf:group',A:{style:'',id:''},E:[{T:1,N:'w2:textbox',A:{ref:'data:dma_notice.nextTitle',tagname:'div','ev:onclick':'',style:'',id:'txt_nextTitleDiv',label:'게시판 타이틀입니다.'}},{T:1,N:'w2:textbox',A:{ref:'data:dma_notice.nextTitle',tagname:'em',style:'',id:'txt_nextTitleEm',label:'다음 글이 없습니다.'}}]},{T:1,N:'w2:textbox',A:{ref:'data:dma_notice.nextCreateDate',style:'',id:'',label:'2025-12-12',class:'date'}}]}]},{T:1,N:'xf:group',A:{tagname:'dl','ev:onclick':'scwin.div_prev_onclick',style:'',id:'dl_prev',class:''},E:[{T:1,N:'xf:group',A:{tagname:'dt',id:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'이전글'}}]},{T:1,N:'xf:group',A:{tagname:'dd',style:'',id:''},E:[{T:1,N:'xf:group',A:{style:'',id:''},E:[{T:1,N:'w2:textbox',A:{ref:'data:dma_notice.prevTitle',tagname:'div',style:'',id:'txt_prevTitleDiv',label:'이전 글이 없습니다.'}},{T:1,N:'w2:textbox',A:{ref:'data:dma_notice.prevTitle',tagname:'em',style:'',id:'txt_prevTitleEm',label:'이전 글이 없습니다.'}}]},{T:1,N:'w2:textbox',A:{ref:'data:dma_notice.prevCreateDate',style:'',id:'',label:'2025-12-12',class:'date'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:40px;display:none;',id:'grp_btns',class:'btn-area right'},E:[{T:1,N:'xf:trigger',A:{style:'',id:'btn_delete',type:'button',class:'btn_cm btn-gray2','ev:onclick':'scwin.btn_delete_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'삭제'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue ',id:'btn_modify',style:'',type:'button','ev:onclick':'scwin.btn_modify_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'수정'}]}]}]}]}]}]}]})