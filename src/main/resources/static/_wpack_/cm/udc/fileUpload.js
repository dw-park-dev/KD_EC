/*amd /cm/udc/fileUpload.xml 20543 096f945e22610184b0a2517b7453c176c3d90f19aa8eefe0937df824c818f8c7 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8',standalone:'no'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:type',E:[{T:3,text:'DEFAULT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{baseNode:'list','ev:onremoverow':'scwin.dlt_file_onremoverow',id:'dlt_file',repeatNode:'map',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'clsfct1',name:'파일순번',dataType:'number'}},{T:1,N:'w2:column',A:{id:'clsfct2',name:'파일순번',dataType:'number'}},{T:1,N:'w2:column',A:{id:'clsfct3',name:'파일순번',dataType:'number'}},{T:1,N:'w2:column',A:{id:'classType',name:'데이터순번',dataType:'text'}},{T:1,N:'w2:column',A:{id:'psnr',name:'페이지카테고리',dataType:'text'}},{T:1,N:'w2:column',A:{id:'floc',name:'파일저장경로',dataType:'text'}},{T:1,N:'w2:column',A:{id:'fname',name:'저장파일명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'createDate',name:'원본파일명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'delYn',name:'삭제',dataType:'text',ignoreStatus:'true',defaultValue:'N'}},{T:1,N:'w2:column',A:{id:'checkYn',name:'체크여부',dataType:'text',ignoreStatus:'true',defaultValue:'N'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'PAGE_CTGRY',name:'파일그룹순번'}}]},{T:1,N:'w2:data'}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{abortTrigger:'',action:'/api/file/getFileList',customHandler:'',encoding:'UTF-8',errorHandler:'','ev:submit':'','ev:submitdone':'scwin.sbm_getFileList_submitdone','ev:submiterror':'',id:'sbm_getFileList',instance:'',mediatype:'application/json',method:'post',mode:'asynchronous',processMsg:'',ref:'data:json,dma_search',replace:'',target:'data:json,dlt_file'}},{T:1,N:'xf:submission',A:{abortTrigger:'',action:'/api/file/saveFileList',customHandler:'',encoding:'UTF-8',errorHandler:'','ev:submit':'','ev:submitdone':'scwin.sbm_saveFile_submitdone','ev:submiterror':'',id:'sbm_saveFile',instance:'',mediatype:'application/json',method:'post',mode:'asynchronous',processMsg:'',ref:'data:json,dlt_file',replace:'',target:''}}]},{T:1,N:'script',A:{lazy:'false',type:'text/javascript'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){// 파일 업로드 완료 후 호출할 콜백 함수
scwin.callBackUploadDoneFunc = null;

// 업로드 가능한 전체 첨부 파일 개수
scwin.maxFileCount = 0;

// 업로드 가능한 개별 첨부 파일 크기 (단위 : Byte)
scwin.maxFileSize = 20971520;

// 업로드 가능한 전체 첨부 파일 크기 (단위 : Byte)
scwin.totalFileSize = 209715200;

// 업로드할 파일 확장자 필터
scwin.filter = "*.*";

// 파일 저장 데이터 순번 (게시판의 경우 게시글 순번)
scwin.dataSeq = 0;

// 파일 그룹 아이디
scwin.pageCtgry = "";

// 파일 저장 Sub Directory
scwin.subDir = "";

/**
 * 페이지 시작 시 Loading 이벤트
 */
scwin.onpageload = function () {
  dlt_file.removeAll();
  scwin.fn_setFileStatus();
  scwin.fn_setDropEventHandler();
  com.util.setGridViewDelCheckBox($p, grd_file);
};

/**
 * 파일 업로드 정책 및 기본 세팅이 완료되면 호출되는 콜백 함수
 */
scwin.fn_callbackFileUploadSetting = function () {
  var filter = "";
  if (com.util.isEmpty($p, scwin.filter) === false) {
    var extArr = scwin.filter.split(",");
    for (idx in extArr) {
      filter += "*." + extArr[idx].trim() + ";";
    }
  } else {
    filter = "*.*";
  }
  mpd_multiFileUpload.setFilter("Filter", filter);
  if (!com.util.isEmpty($p, scwin.pageCtgry)) {
    dma_search.set("PAGE_CTGRY", scwin.pageCtgry);
    mpd_multiFileUpload.removeAllFiles();
  } else {
    mpd_multiFileUpload.removeAllFiles();
    dlt_file.removeAll();
    scwin.fn_setFileStatus();
  }
};

/**
 * File Drop Event Handler를 세팅한다.
 */
scwin.fn_setDropEventHandler = function () {
  var fileDragDom = grd_file.render;
  fileDragDom.addEventListener("dragover", scwin.fn_doHandleDrop, false);
  fileDragDom.addEventListener("dragenter", scwin.fn_doHandleDrop, false);
  fileDragDom.addEventListener("dragleave", scwin.fn_doHandleDrop, false);
  fileDragDom.addEventListener("drop", scwin.fn_doHandleDrop, false);
};

/**
 * 업로드할 파일 Drop를 업로드할 파일로 등록한다.
 */
scwin.fn_doHandleDrop = function (e) {
  try {
    WebSquare.event.stopEvent(e);
    var fileData = e.dataTransfer.files;
    var uploadFileData = [];
    for (var idx = 0; idx < fileData.length; idx++) {
      var isExisted = false;
      for (var fileIdx in mpd_multiFileUpload.fileArray) {
        if (fileData[idx].name === mpd_multiFileUpload.fileArray[fileIdx].name) {
          isExisted = true;
        }
      }
      if (isExisted === false) {
        uploadFileData.push(fileData[idx]);
        mpd_multiFileUpload.fileArray.push(fileData[idx]);
        mpd_multiFileUpload.fileNameArr.push(fileData[idx].name);
        mpd_multiFileUpload._inx++;
      }
    }
    scwin.fn_selectCallback(uploadFileData);
    //console.table(mpd_multiFileUpload.fileArray);
  } catch (ex) {
    console.error(ex);
  }
};

/**
 * 파일 업로드 상태 정보를 업데이트 한다.
 */
scwin.fn_setFileStatus = function () {
  var fileInfo = scwin.fn_getCurrentFileInfo();
  //		tbx_fileCount.setValue(fileInfo.fileCount + " / " + scwin.maxFileCount);
  tbx_fileSize.setValue(com.num.formatByte($p, fileInfo.fileSize) + " / " + com.num.formatByte($p, scwin.totalFileSize));
};

/**
 * 업로드할 파일 선택이 완료되면 호출되는 콜백 함수
 */
scwin.fn_selectCallback = function (data) {
  var isValid = true;
  var fileInfo = scwin.fn_getCurrentFileInfo();
  var newFileInfo = {
    fileCount: 0,
    fileSize: 0
  };
  for (var idx in data) {
    if (scwin.maxFileSize < data[idx].size) {
      var alertMsg = com.data.getMessage($p, "MSG_CM_00007", data[idx].name, com.num.formatByte($p, scwin.maxFileSize));
      com.win.alert($p, alertMsg);
      mpd_multiFileUpload.removeFile(data[idx].name);
      delete data[idx];
    } else {
      newFileInfo.fileCount++;
      newFileInfo.fileSize += data[idx].size;
    }
  }
  if (scwin.maxFileCount < fileInfo.fileCount + newFileInfo.fileCount) {
    var alertMsg = com.data.getMessage($p, "MSG_CM_00008", scwin.maxFileCount);
    com.win.alert($p, alertMsg);
    isValid = false;
  }
  if (scwin.totalFileSize < fileInfo.fileSize + newFileInfo.fileSize && isValid === true) {
    var alertMsg = com.data.getMessage($p, "MSG_CM_00009", com.num.formatByte($p, scwin.totalFileSize));
    com.win.alert($p, alertMsg);
    isValid = false;
  }
  if (isValid === false) {
    for (var idx in data) {
      mpd_multiFileUpload.removeFile(data[idx].name);
    }
    return;
  }
  if (data.length > 0) {
    var newFileCount = data.length;
    var fileInfoList = [];
    for (var idx in data) {
      var fileInfo = {
        "clsfct1": scwin.fileId,
        "fname": data[idx].name,
        "FILE_SIZE": data[idx].size
      };
      fileInfoList.push(fileInfo);
    }
    var lastIdx = dlt_file.getRowCount();
    var totalFileCount = lastIdx + fileInfoList.length;
    dlt_file.insertJSON(lastIdx, fileInfoList);
    for (var idx = lastIdx; idx < totalFileCount; idx++) {
      grd_file.setCellClass(idx, "status", "progress");
    }
    grd_file.setFocusedCell(totalFileCount - 1, "clsfct1", false);
  }
  scwin.fn_setFileStatus();
};

/**
 * 현재 업로드된 파일 정보를 반환한다.
 */
scwin.fn_getCurrentFileInfo = function () {
  var fileInfo = {
    fileCount: 0,
    fileSize: 0
  };
  var fileList = dlt_file.getAllFilteredJSON();
  for (var idx in fileList) {
    var rowStatus = fileList[idx].rowStatus;
    if (rowStatus === "C" || rowStatus === "U" || rowStatus === "R") {
      fileInfo.fileCount++;
      fileInfo.fileSize += com.num.parseInt($p, fileList[idx].FILE_SIZE);
    }
  }
  ;
  return fileInfo;
};

/**
 * 전체 파일 정보를 지운다.
 */
scwin.fn_clearFiles = function () {
  dlt_file.removeAll();
  mpd_multiFileUpload.setMaxFileCount(scwin.maxFileCount);
};

/**
 * 파일 업로드 진행 상황을 업데이트한다.
 */
scwin.mpd_multiFileUpload_onprogress = function (data) {
  var rowIdx = dlt_file.getMatchedIndex("fname", data.fileName);
  for (var idx = 0; idx < rowIdx.length; idx++) {
    var fileInfo = dlt_file.getRowJSON(rowIdx[idx]);
    if (fileInfo.rowStatus === "C" && com.util.isEmpty($p, fileInfo.fileId) === true) {
      if (data.percentData < 100) {
        dlt_file.setCellData(rowIdx[idx], "status", data.percentData);
      } else {
        dlt_file.setCellData(rowIdx[idx], "status", "S");
      }
    }
  }
};

/**
 * 파일 업로드가 완료되면 호출되는 콜백 함수
 */
scwin.mpd_multiFileUpload_ondone = function (data) {
  console.log("data =", data);
  var newFileCount = data.length;
  for (var fileIdx = 0; fileIdx < newFileCount; fileIdx++) {
    var rowIdx = dlt_file.getMatchedIndex("fname", data[fileIdx].localFile);
    dlt_file.setBroadcast(false);
    for (var idx = 0; idx < rowIdx.length; idx++) {
      var fileInfo = dlt_file.getRowJSON(rowIdx[idx]);
      if (fileInfo.rowStatus === "C" && fileInfo.status === gcm.MESSAGE_CODE.STATUS_SUCCESS) {
        console.log("데이터 시퀀스", scwin.dataSeq);
        dlt_file.setCellData(rowIdx[idx], "clsfct1", scwin.dataSeq);
        dlt_file.setCellData(rowIdx[idx], "PAGE_CTGRY", scwin.pageCtgry);
        dlt_file.setCellData(rowIdx[idx], "floc", scwin.subDir);
        dlt_file.setCellData(rowIdx[idx], "fname", data[fileIdx].file);
        dlt_file.setCellData(rowIdx[idx], "FILE_SIZE", data[fileIdx].size);
        dlt_file.setCellData(rowIdx[idx], "FILE_TYPE", scwin.fileType);
        grd_file.refreshCell(rowIdx[idx], "fname");
      }
    }
    dlt_file.setBroadcast(true, true);
  }
  scwin.fn_saveFileInfo();
};

/**
 * 업로드 상태 표시 Display Formatter
 */
scwin.fn_setDisplayStatus = function (value) {
  if (value === "S") {
    return "Completed";
  } else if (value === "E") {
    return "Error";
  } else if (com.num.parseInt($p, value) > 0 && com.num.parseInt($p, value) < 100) {
    return "<div style='width:" + value + "%; height:100%;' class='div_progress'>" + value + "%</div>";
  } else {
    return "<div style='width:0%; height:100%;' class='div_progress'></div>";
  }
};

/**
 * 업로드하려는 파일을 다시 삭제할 때 발생하는 이벤트
 */
scwin.dlt_file_onremoverow = function (info) {
  for (var idx in info.removedDataObj) {
    var fileName = info.removedDataObj[idx][6];
    mpd_multiFileUpload.removeFile(fileName);
  }
  scwin.fn_setFileStatus();
};

/**
 * 기존에 등록된 파일을 Double Click 클릭하면 파일다운로드가 동작함
 */
scwin.fn_customFormatterFileNm = function (data, formattedData, rowIndex, colIndex) {
  var fileSeq = dlt_file.getCellData(rowIndex, "clsfct1");
  var pageCtgry = dlt_file.getCellData(rowIndex, "PAGE_CTGRY");
  if (com.util.isEmpty($p, fileSeq) === false) {
    return "<a href='" + gcm.CONTEXT_PATH + gcm.FILE_DOWNLOAD_URL + fileSeq + "' target='_blank'>" + formattedData + "</a>";
  } else {
    return formattedData;
  }
};

/**
 * 파일 사이즈를 적절한 포맷으로 변환해서 반환한다.
 */
scwin.fn_displayFileSize = function (value) {
  return com.num.formatByte($p, value);
};

/**
 * 파일 데이터 저장 후 콜백 함수
 */
scwin.sbm_saveFile_submitdone = function (e) {
  if (e.responseJSON.rsMsg.statusCode === gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    var fileList = e.responseJSON.dlt_file;
    var rowCount = dlt_file.getRowCount();
    for (var rowIdx = 0; rowIdx < rowCount; rowIdx++) {
      if (dlt_file.getRowStatus(rowIdx) === "C") {
        for (var fileIdx in fileList) {
          if (dlt_file.getCellData(rowIdx, "fname") === fileList[fileIdx].fname) {
            dlt_file.setCellData(rowIdx, "clsfct1", fileList[fileIdx].clsfct1);
            dlt_file.modifyRowStatus(rowIdx, "R");
            grd_file.refreshCell(rowIdx, "fname");
          }
        }
      }
    }
    scwin.fn_setFileStatus();
    dlt_file.removeRows(dlt_file.getDeletedIndex());
    dlt_file.reform();
    if (typeof scwin.callBackUploadDoneFunc === "function") {
      scwin.callBackUploadDoneFunc(true);
    }
  } else {
    scwin.fn_setFileStatus();
    if (typeof scwin.callBackUploadDoneFunc === "function") {
      scwin.callBackUploadDoneFunc(false);
    }
  }
};

/**
 * 파일 아이디 가져오기 또는 파일 정보 반환 Submit Done 함수
 */
scwin.sbm_getFileList_submitdone = function (e) {
  if (e.responseJSON.dlt_file.length >= 0) {
    dlt_file.setJSON(e.responseJSON.dlt_file);
    scwin.fn_setFileStatus();
  }
  mpd_multiFileUpload.removeAllFiles();
};

/**
 * 파일 업로드 전에 파라미터 정보를 세팅한다.
 */
scwin.fn_setUploadParam = function () {
  mpd_multiFileUpload.setParam(0, "subDir", scwin.subDir);
  var fileCount = mpd_multiFileUpload.getFileCount();
  for (var idx = 1; idx <= fileCount; idx++) {
    mpd_multiFileUpload.setParam(idx, "PAGE_CTGRY", scwin.pageCtgry);
  }
};

/**
 * 파일 업로드 과정에서 에러 발생 시 발생하는 이벤트 함수
 */
scwin.mpd_multiFileUpload_onerror = function (data) {
  com.win.alert($p, "파일 업로드에 실패했습니다.");
};

/**
 * 데이터 순번을 세팅하고, 기존에 업로드된 파일 목록 정보를 표시한다.
 */
scwin.fn_setDataSeq = function (dataSeq, pageCtgry, fileType) {
  if (com.util.isEmpty($p, dataSeq) === false) {
    scwin.dataSeq = dataSeq;
    var searchParam = {
      dma_search: {
        clsfct1: dataSeq,
        PAGE_CTGRY: pageCtgry,
        FILE_TYPE: fileType != null ? fileType : ""
      }
    };
    com.sbm.execute($p, sbm_getFileList, searchParam);
  } else {
    scwin.dataSeq = 0;
  }
};

/**
 * 파일 추가 & 삭제 상태를 원복한다.
 */
scwin.fn_undoFileUpload = function () {
  dlt_file.undoAll();
  dlt_file.removeRows(dlt_file.getInsertedIndex());
  mpd_multiFileUpload.removeAllFiles();
};

/**
 * File Upload WFrame을 초기화한다.
 *
 * @date 2020.06.22
 * @param {Object} fileUploadFrame File Upload WFrame 객체
 * @param {Object} option File Upload 옵션 정보
 * @param {Function} callbackUploadDoneFunc 파일 업로드 완료 후 콜백 함수
 * @author 박상규
 * @example
// 첨부 파일 업로드 모듈 초기 설정 옵션
// - option.maxFileCount : 업로드 가능한 첨부 파일 개수
// - option.totalFileSize : 업로드 가능한 전체 첨부 파일 크기 (개별 첨부 파일 크기는 서버 프레임워크에서 세팅함)
// - option.pageCtgry : 파일 그룹 아이디 (신규 등록 화면이면 ""로 세팅하고, 수정 화면이면 기존에 등록된 파일 그룹 아이디를 세팅함)
var option = {
	maxFileCount : 3,
	totalFileSize : 209715200,
	policy : "templates",
	pageCtgry : "23",
	filter : "*.jpg,*.png,*.gif"
};

// 첨부 파일 업로드 모듈 초기 설정
// - fileUploadFrame File Upload WFrame 객체
// - option File Upload 옵션 정보
// - callbackUploadDoneFunc 파일 업로드 완료 후 콜백 함수
// 실제 DB에 내용과 첨부 파일 정보 저장 처리를 callbackUploadDoneFunc에 정의된 콜백함수에서 처리해야 한다.
com.setFileUpload(option, scwin.callbackUploadDone);
 */
scwin.fn_setFileUpload = function (option, callbackUploadDoneFunc) {
  try {
    if (com.util.isEmpty($p, option.pageCtgry) === false) {
      scwin.pageCtgry = option.pageCtgry;
    } else {
      scwin.pageCtgry = 0;
    }
    scwin.maxFileCount = option.maxFileCount;
    scwin.maxFileSize = option.maxFileSize;
    scwin.totalFileSize = option.totalFileSize;
    if (com.util.isEmpty($p, option.filter) == false) {
      scwin.filter = option.filter;
    }
    mpd_multiFileUpload.setMaxFileCount(scwin.maxFileCount);
    mpd_multiFileUpload.setMaxFileSize(scwin.maxFileSize);
    if (typeof option.subDir !== "undefined") {
      scwin.subDir = option.subDir;
    }
    scwin.fn_setDataSeq(option.dataSeq, option.pageCtgry, option.fileType);
    scwin.callBackUploadDoneFunc = callbackUploadDoneFunc;
    scwin.fn_callbackFileUploadSetting();
  } catch (ex) {
    console.error(ex);
  }
};

/**
 * File Upload를 시작한다.
 */
scwin.fn_startFileUpload = function () {
  try {
    if (mpd_multiFileUpload.getFileInfos().length > 0) {
      scwin.fn_setUploadParam();
      mpd_multiFileUpload.startUpload();
    } else {
      scwin.fn_saveFileInfo();
    }
  } catch (ex) {
    console.error(ex);
  }
};

/**
 * 업데이트된 파일 정보를 반환한다.
 */
scwin.fn_getUpdatedFile = function () {
  return dlt_file.getModifiedJSON({
    saveRemovedData: false
  });
};

/**
 * 파일 정보를 DB에 저장한다.
 */
scwin.fn_saveFileInfo = function () {
  //삭제가 되는 경우 필터에 의해서 isModified 에 안 잡히므로 조건 뺌
  if (com.data.isModified($p, dlt_file)) {
    com.sbm.execute($p, sbm_saveFile);
  } else {
    if (typeof scwin.callBackUploadDoneFunc === "function") {
      scwin.callBackUploadDoneFunc(true);
    }
  }
};
scwin.grd_file_oncellclick = function (row, col, colId) {
  if (colId == "delYn") {
    //삭제 버튼 
    if (dlt_file.getRowStatus(row) == "C") {
      dlt_file.removeRow(row);
    } else {
      dlt_file.deleteRow(row);
      dlt_file.setCellData(row, "delYn", "Y");

      //그리드에 delYn='N' 인 건만 filter
      dlt_file.setColumnFilter({
        type: 'row',
        colIndex: 'delYn',
        key: "N",
        condition: 'and'
      });
    }

    //개수, 사이즈 다시 계산
    scwin.fn_setFileStatus();
  }
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'fileMultiUpload'},E:[{T:1,N:'xf:group',A:{class:'header'},E:[{T:1,N:'xf:trigger',A:{type:'button',class:'BTN_AUTH_SAVE'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'파일 첨부'}]}]},{T:1,N:'w2:multiupload',A:{'ev:onprogress':'scwin.mpd_multiFileUpload_onprogress',mode:'html5_transparent','ev:ondone':'scwin.mpd_multiFileUpload_ondone','ev:onerror':'scwin.mpd_multiFileUpload_onerror',displaySizeUnit:'MB',action:'',style:'',wmode:'false',id:'mpd_multiFileUpload',maxsize:'1000000000',uploadButton:'',selectCallback:'scwin.fn_selectCallback'}},{T:1,N:'xf:group',A:{tagname:'p'},E:[{T:1,N:'w2:span',A:{label:'파일 첨부 용량 : '}},{T:1,N:'w2:span',A:{id:'tbx_fileSize',label:'0MB / 200MB'}}]}]},{T:1,N:'xf:group',A:{class:'table-wrap fileupload-table-wrap'},E:[{T:1,N:'w2:gridView',A:{style:'height: 100px',visibleRowNum:'5',autoFit:'allColumn',dataList:'data:dlt_file',focusMode:'row',id:'grd_file',sortable:'false',wheelRows:'0',tooltipDisplay:'false','ev:oncellclick':'scwin.grd_file_oncellclick'},E:[{T:1,N:'w2:caption',A:{id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{id:'header1'},E:[{T:1,N:'w2:row',A:{id:'row1'},E:[{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column11',inputType:'text',removeBorderStyle:'false',style:'',value:'파일명',width:'150'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column14',inputType:'text',removeBorderStyle:'false',style:'',value:'전송결과',width:'',hidden:'true'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column7',inputType:'text',removeBorderStyle:'false',style:'',value:'파일크기',width:'100'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',fixColumnWidth:'true',inputType:'text',value:'삭제',width:'30'}}]}]},{T:1,N:'w2:gBody',A:{id:'gBody1'},E:[{T:1,N:'w2:row',A:{id:'row2'},E:[{T:1,N:'w2:column',A:{blockSelect:'false',customFormatter:'scwin.fn_customFormatterFileNm',displayMode:'label',id:'fname',inputType:'text',readOnly:'true',removeBorderStyle:'false',textAlign:'left',width:'150'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayFormatter:'scwin.dn_setDisplayStatus',displayMode:'label',id:'status',inputType:'text',readOnly:'true',removeBorderStyle:'false',width:''}},{T:1,N:'w2:column',A:{blockSelect:'false',displayFormatter:'scwin.fn_displayFileSize',displayMode:'label',id:'FILE_SIZE',inputType:'text',readOnly:'true',removeBorderStyle:'false',textAlign:'right',width:'100'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'delYn',inputType:'checkbox',width:'30',class:'drop rvs notLabel',checkboxLabel:'선택'}}]}]}]}]}]}]}]}]})