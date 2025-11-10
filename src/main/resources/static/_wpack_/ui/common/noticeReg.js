/*amd /ui/common/noticeReg.xml 7733 70fae21203b94194639896caa77d7a48e1f5aa16005d5eb118aaf59d8e43fdad */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'bspCd',name:'타입',dataType:'text'}},{T:1,N:'w2:key',A:{id:'cdInd',name:'name1',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardIdx',name:'idx',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_notice'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'boardIdx',name:'idx',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardType',name:'계약유형',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardTitle',name:'제목',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardContent',name:'내용',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardWriter',name:'작성자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardRegDate',name:'등록일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'boardModDate',name:'수정일',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_fileSearch',style:''},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'clsfct1',name:'clsfct1'}},{T:1,N:'w2:key',A:{dataType:'text',id:'clsfct2',name:'clsfct2'}},{T:1,N:'w2:key',A:{dataType:'text',id:'clsfct3',name:'clsfct2'}},{T:1,N:'w2:key',A:{dataType:'text',id:'classType',name:'classType'}},{T:1,N:'w2:key',A:{dataType:'text',id:'psnr',name:'psnr'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_saveNotice',ref:'data:json,["dma_notice"]',target:'data:json,dma_search',action:'/api/common/saveNotice',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveNotice_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getFileList',ref:'data:json,dma_fileSearch',target:'data:json,dlt_file',action:'/api/file/getFileList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중입니다.','ev:submit':'','ev:submitdone':'scwin.sbm_getFileList_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.param = com.data.getParameter($p);
/**
 * 초기 스크립트 수행 함수 정의
 */
scwin.onpageload = function () {
  var codeOptions = [{
    "code": "AACTBD",
    "compID": "sbx_system"
  }];
  com.data.setElecContCommonCode($p, codeOptions);
  scwin.setFileUploadOptions();
  if (scwin.param.boardInfo != null) {
    dma_notice.setJSON(scwin.param.boardInfo);
    edt_content.setHTML(dma_notice.get('boardContent'));
    if (scwin.param.fileList.length !== 0) {
      console.log(scwin.param.fileList);
      udc_fileMultiUpload.setFileList(scwin.param.fileList);
    }
  }
};

/**
 * 파일 업로드 옵션을 동적으로 설정하는 함수
 */
scwin.setFileUploadOptions = function () {
  var options = {
    maxFileCount: 10,
    maxFileSize: 2009715200,
    totalFileSize: 2009715200,
    subDir: "Notify",
    filter: "gif, jpg, bmp, png, zip, txt, ppt, pptx, xls, xlsx, doc, docx, xml, csv, pdf",
    dataKey: dma_search.get("boardIdx"),
    classType: "CC"
  };

  // UDC에 옵션 설정
  udc_fileMultiUpload.setFileUpload(options);
};
scwin.edt_content_onchange = function () {
  dma_notice.set("boardContent", edt_content.getHTML());
};
scwin.btn_save_onclick = function (e) {
  if (com.util.isEmpty($p, dma_notice.get('boardType'))) {
    com.win.alert($p, '공지사항 유형을 선택해주세요.');
    return;
  }
  const fileModifiedCount = udc_fileMultiUpload.getUpdatedFile().length;

  // TODO: boardContent만 수정 시 수정되지 않은것으로 간주됨
  if (com.data.isModified($p, dma_notice) == false && fileModifiedCount == 0) {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00032"));
  } else {
    com.win.confirm($p, "저장하시겠습니까?", function (res) {
      if (res.clickValue) {
        com.sbm.execute($p, sbm_saveNotice);
      }
    });
  }
};

/**
 * 파일 업로드 완료 후 호출되는 콜백 함수
 * @param {String} isSuccess 파일 전송 성공 여부 (1개라도 업로드에 실패한 파일이 있으면 false를 반환함)
 */
scwin.udc_fileMultiUpload_onFileUploadDone = function (isSuccess) {
  console.log("isSuccess ==== ", isSuccess);
};
scwin.sbm_saveNotice_submitdone = function (e) {
  const fileModifiedCount = udc_fileMultiUpload.getUpdatedFile().length;
  if (fileModifiedCount > 0) {
    console.log(e.responseJSON);
    let dataKey = e.responseJSON.result.boardIdx;
    console.log(dataKey);
    udc_fileMultiUpload.startFileUpload(dataKey);
  }
  com.win.alert($p, "공지사항이 정상적으로 저장되었습니다.");
};
}}}]},{T:1,N:'w2:require',A:{as:'udc_fileMultiUpload',type:'page',variableClone:'true',src:'/cm/udc/fileMultiUpload.xml'}}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw bg-type',id:'',style:''},E:[{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'gvwbox wq_flx',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'table-write type2',id:'',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',class:'',id:'',style:'',tabIndex:'',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:180px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{id:'',label:'공지사항 유형선택',style:''}}]},{T:1,N:'xf:group',A:{class:'',style:'',tagname:'td'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'3'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{id:'sbx_system',chooseOption:'true',style:'width:200px;',submenuSize:'auto',allOption:'',disabled:'false',direction:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',ref:'data:dma_notice.boardType',chooseOptionLabel:'선택하세요'},E:[{T:1,N:'xf:choices'}]}]}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{id:'',label:'제목',style:''}}]},{T:1,N:'xf:group',A:{class:'',style:'',tagname:'td'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'3'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_notice.boardTitle'}}]}]}]},{T:1,N:'xf:group',A:{class:'write-area',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'edit-area',id:'',style:'margin-bottom:20px;'},E:[{T:1,N:'w2:editor',A:{id:'edt_content',style:'width:100%;height:400px;',language:'ko',menubar:'defaultImage',resizable:'true','ev:onchange':'scwin.edt_content_onchange'}}]},{T:1,N:'w2:udc_fileMultiUpload',A:{filter:'',maxFileCount:'',style:'width:100%;height:240px;',totalFileSize:'',maxFileSize:'',fileGrpSeq:'',id:'udc_fileMultiUpload','ev:onFileUploadDone':'scwin.udc_fileMultiUpload_onFileUploadDone',subDir:'',dataSeq:''}}]}]}]},{T:1,N:'xf:group',A:{class:'btn-area right',id:'',style:'margin-bottom:40px;'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue ','ev:onclick':'scwin.btn_save_onclick',id:'btn_trigger2',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]}]}]}]}]}]})