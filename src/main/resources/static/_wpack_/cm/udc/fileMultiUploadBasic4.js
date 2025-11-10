/*amd /cm/udc/fileMultiUploadBasic4.xml 31165 303397b31616ad60210cbfedbafa1c96073f3ce470d05c95d4118a587275ba80 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8',standalone:'no'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:type',A:{palette:'support'},E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'w2:publicInfo',A:{method:'scwin.setDataSeq,scwin.undoFileUpload,scwin.setFileUpload,scwin.getUpdatedFile,scwin.startFileUpload,scwin.setFileSelectingButtonDisabled,scwin.isModified,scwin.callbackFileUploadSetting,scwin.setDropEventHandler,scwin.doHandleDrop,scwin.setFileStatus,scwin.selectCallback,scwin.getCurrentFileInfo,scwin.clearFiles,scwin.generateServerFilePath,scwin.setUploadParam,scwin.setDisplayStatus,scwin.customFormatterFileNm,scwin.displayFileSize,scwin.sbm_saveFile_submitdone,scwin.sbm_selectFile_submitdone,scwin.saveFileInfo,scwin.getNextPsnr,scwin.getFileList,scwin.fn_displayFile,scwin.setFileList',component:''}},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{baseNode:'list','ev:onremoverow':'scwin.dlt_file_onremoverow',id:'dlt_file',repeatNode:'map',saveRemovedData:'true',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'chkYn',ignoreStatus:'true',name:'선택'}},{T:1,N:'w2:column',A:{dataType:'text',id:'clsfct1',name:'분류코드1'}},{T:1,N:'w2:column',A:{dataType:'text',id:'clsfct2',name:'분류코드2'}},{T:1,N:'w2:column',A:{dataType:'text',id:'clsfct3',name:'분류코드3'}},{T:1,N:'w2:column',A:{dataType:'text',id:'classType',name:'분류'}},{T:1,N:'w2:column',A:{dataType:'number',id:'psnr',name:'개인순번'}},{T:1,N:'w2:column',A:{dataType:'text',id:'floc',name:'업로드위치'}},{T:1,N:'w2:column',A:{dataType:'text',id:'fname',name:'원본파일명'}},{T:1,N:'w2:column',A:{dataType:'text',defaultValue:'N',id:'deleteYn',name:'삭제여부'}},{T:1,N:'w2:column',A:{dataType:'text',id:'createDate',name:'생성일시'}},{T:1,N:'w2:column',A:{dataType:'text',defaultValue:'N',id:'checkYn',name:'체크여부'}},{T:1,N:'w2:column',A:{dataType:'text',id:'status',name:'파일전송상태'}},{T:1,N:'w2:column',A:{dataType:'number',id:'fileSize',name:'파일크기'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_fileInfo',style:''},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'clsfct1',name:'분류코드1'}},{T:1,N:'w2:key',A:{dataType:'text',id:'classType',name:'분류'}},{T:1,N:'w2:key',A:{dataType:'text',id:'deleteYn',name:'삭제여부'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_fileSearch',style:''},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{dataType:'text',id:'clsfct1',name:'clsfct1'}},{T:1,N:'w2:key',A:{dataType:'text',id:'clsfct2',name:'clsfct2'}},{T:1,N:'w2:key',A:{dataType:'text',id:'clsfct3',name:'clsfct2'}},{T:1,N:'w2:key',A:{dataType:'text',id:'classType',name:'classType'}},{T:1,N:'w2:key',A:{dataType:'text',id:'psnr',name:'psnr'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{abortTrigger:'',action:'/api/file/saveBidFileList',customHandler:'',encoding:'UTF-8',errorHandler:'','ev:submit':'','ev:submitdone':'scwin.sbm_saveFileList_submitdone','ev:submiterror':'',id:'sbm_saveBidFileList',instance:'',mediatype:'application/json',method:'post',mode:'asynchronous',processMsg:'',ref:'data:json,{"action":"modified","id":"dlt_file"}',replace:'',target:''}},{T:1,N:'xf:submission',A:{abortTrigger:'',action:'/api/file/selectFile',customHandler:'',encoding:'UTF-8',errorHandler:'','ev:submit':'','ev:submitdone':'scwin.sbm_selectFile_submitdone','ev:submiterror':'',id:'sbm_selectFile',instance:'',mediatype:'application/json',method:'post',mode:'asynchronous',processMsg:'',ref:'data:json,dma_fileInfo',replace:'',target:''}},{T:1,N:'xf:submission',A:{abortTrigger:'',action:'/api/file/saveFileList',customHandler:'',encoding:'UTF-8',errorHandler:'','ev:submit':'','ev:submitdone':'scwin.sbm_saveFile_submitdone','ev:submiterror':'',id:'sbm_saveFile',instance:'',mediatype:'application/json',method:'post',mode:'asynchronous',processMsg:'',ref:'data:json,dlt_file',replace:'',target:'',style:''}}]},{T:1,N:'script',A:{lazy:'false',type:'text/javascript'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){/**
 * @component
 * @company 
 * @developer ucanon
 * @variableClone true
 * @notSupportBrowser 
 * @version 1.0
 * @htmlRender 
 * @icon 
 * @disableIcon 
 * @width 100%
 * @height 191px
 * @description 멀티 파일 업로드 UDC
 */

/**
 * @property
 * @name style
 * @category 01.Basic & ETC
 * @type string
 * @option 
 * @default width:100%; height:191px
 * @necessary N
 * @description desc
 */

/**
 * @property
 * @name class
 * @category 01.Basic & ETC
 * @type string
 * @option 
 * @default 
 * @necessary N
 * @description desc
 */

/**
 * @property
 * @name id
 * @category 01.Basic & ETC
 * @type string
 * @option 
 * @default 
 * @necessary N
 * @description desc
 */

/**
 * @property
 * @name maxFileCount
 * @category 01.Basic & ETC
 * @type number
 * @option 
 * @default 10
 * @necessary N
 * @description 최대 업로드 파일 개수
 */

/**
 * @property
 * @name maxFileSize
 * @category 01.Basic & ETC
 * @type number
 * @option 
 * @default 536870912
 * @necessary N
 * @description 업로드할 개별 파일 사이즈 (websquare.xml 환경설정 파일의 maxUploadSize 값보다 커서는 안됨)
 */

/**
 * @property
 * @name totalFileSize
 * @category 01.Basic & ETC
 * @type number
 * @option 
 * @default 2009715200
 * @necessary N
 * @description 업로드할 전체 파일 사이즈
 */

/**
 * @property
 * @name subDir
 * @category 01.Basic & ETC
 * @type string
 * @option 
 * @default 
 * @necessary N
 * @description 파일의 저장할 subDir 디렉터리 경로 설정(설정하지 않은 경우 websquare.xml 환경설정 파일의 baseDir 경로에 파일이 저장됨)
 */

/**
 * @property
 * @name filter
 * @category 01.Basic & ETC
 * @type string
 * @option 
 * @default gif, jpg, bmp, png, zip, txt, ppt, pptx, xls, xlsx, doc, docx, xml, csv, pdf
 * @necessary N
 * @description 공백("")으로 설정하면 모든 파일(*.*)로 설정됨
 */

/**
 * @property
 * @name fileGrpSeq
 * @category 01.Basic & ETC
 * @type number
 * @option 
 * @default 
 * @necessary Y
 * @description 파일 그룹 관리에서 등록한 파일 그룹 순번
 */

/**
 * @event
 * @name onFileUploadDone
 * @description 파일 업로드 완료 시 발생하는 이벤트 함수
 * @param {boolean} isSuccess 파일 전송 성공 여부 (1개라도 업로드에 실패한 파일이 있으면 false를 반환함) 
 * @example 
 */

/**
 * 페이지 시작 시 Loading 이벤트
 */
scwin.onpageload = function () {
  scwin.setFileStatus();
  scwin.setDropEventHandler();
  com.util.setGridViewDelCheckBox($p, grd_file);
};

/**
 * @method
 * @name setFileUpload
 * @description 파일 업로드 옵션을 설정하는 함수
 * @param {string} option 파일 업로드 옵션 
 * @returns 
 * @hidden N
 * @exception 
 * @example // 첨부 파일 업로드 모듈 초기 설정 옵션
// - option.maxFileCount : 업로드 가능한 첨부 파일 개수
// - option.totalFileSize : 업로드 가능한 전체 첨부 파일 크기 (개별 첨부 파일 크기는 서버 프레임워크에서 세팅함)
// - option.fileGrpSeq : 파일 그룹 아이디 (신규 등록 화면이면 ""로 세팅하고, 수정 화면이면 기존에 등록된 파일 그룹 아이디를 세팅함)
var option = {
    maxFileCount : 3,
    totalFileSize : 209715200,
    policy : "templates",
    fileGrpSeq : "23",
    filter : "*.jpg,*.png,*.gif"
};

// 첨부 파일 업로드 모듈 초기 설정
// - fileUploadFrame File Upload WFrame 객체
// - option File Upload 옵션 정보
com.setFileUpload(option);
 */
scwin.setFileUpload = function (option) {
  scwin.option = {};
  try {
    scwin.option.maxFileCount = option.maxFileCount;
    scwin.option.maxFileSize = option.maxFileSize;
    scwin.option.totalFileSize = option.totalFileSize;
    scwin.option.subDir = option.subDir;
    scwin.option.filter = option.filter;
    scwin.option.dataKey = option.dataKey;
    scwin.option.clsfct2 = option.clsfct2; // 입찰 필수값
    scwin.option.clsfct3 = option.clsfct3 || ""; // 협력사 코드
    scwin.option.classType = option.classType;
    if (mpd_multiFileUpload) {
      mpd_multiFileUpload.setMaxFileCount(scwin.option.maxFileCount);
      mpd_multiFileUpload.setMaxFileSize(scwin.option.maxFileSize);
    }
    scwin.setFileSelectingButtonDisabled(false);
    scwin.callbackFileUploadSetting();
  } catch (ex) {
    console.error("setFileUpload 오류:", ex);
  }
};

/**
 * 파일 업로드 정책 및 기본 세팅이 완료되면 호출되는 콜백 함수
 */
scwin.callbackFileUploadSetting = function () {
  var filter = "";
  if (com.util.isEmpty($p, scwin.option.filter) === false) {
    var extArr = scwin.option.filter.split(",");
    for (var idx in extArr) {
      filter += "*." + extArr[idx].trim() + ";";
    }
  } else {
    filter = "*.*";
  }
  mpd_multiFileUpload.setFilter("Filter", filter);
  if (com.num.parseInt($p, scwin.option.fileGrpSeq) > 0) {
    dma_fileInfo.set("FILE_GRP_SEQ", scwin.option.fileGrpSeq);
    mpd_multiFileUpload.removeAllFiles();
  } else {
    mpd_multiFileUpload.removeAllFiles();
    dlt_file.removeAll();
    scwin.setFileStatus();
  }
};

/**
 * File Drop Event Handler를 세팅한다.
 */
scwin.setDropEventHandler = function () {
  var fileDragDom = grd_file.render;
  fileDragDom.addEventListener("dragover", scwin.doHandleDrop, false);
  fileDragDom.addEventListener("dragenter", scwin.doHandleDrop, false);
  fileDragDom.addEventListener("dragleave", scwin.doHandleDrop, false);
  fileDragDom.addEventListener("drop", scwin.doHandleDrop, false);
};

/**
 * 업로드할 파일 Drop를 업로드할 파일로 등록한다.
 */
scwin.doHandleDrop = function (e) {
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
    scwin.selectCallback(uploadFileData);
    console.table(mpd_multiFileUpload.fileArray);
  } catch (ex) {
    console.error(ex);
  }
};

/**
 * 파일 업로드 상태 정보를 업데이트 한다.
 */
scwin.setFileStatus = function () {
  var fileInfo = scwin.getCurrentFileInfo();
  // tbx_fileCount.setValue(fileInfo.fileCount + " / " + scwin.option.maxFileCount);
  // tbx_fileSize.setValue(com.num.formatByte(fileInfo.fileSize) + " / " + com.num.formatByte(scwin.option.totalFileSize));
};

/**
 * 업로드할 파일 선택이 완료되면 호출되는 콜백 함수
 */
scwin.selectCallback = function (data) {
  var isValid = true;
  var fileInfo = scwin.getCurrentFileInfo();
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
    var alertMsg = com.data.getMessage($p, "MSG_CM_00008", scwin.option.maxFileCount);
    com.win.alert($p, alertMsg);
    isValid = false;
  }
  if (scwin.totalFileSize < fileInfo.fileSize + newFileInfo.fileSize && isValid === true) {
    var alertMsg = com.data.getMessage($p, "MSG_CM_00009", com.num.formatByte($p, scwin.option.totalFileSize));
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
        "clsfct1": scwin.option.dataKey,
        "clsfct2": scwin.option.clsfct2,
        "clsfct3": scwin.option.clsfct3 || "",
        "classType": scwin.option.classType,
        "psnr": 0,
        // 서버에서 생성
        "floc": "",
        // 업로드 후 설정
        "fname": data[idx].name,
        // 원본 파일명
        "deleteYn": "N",
        "createDate": "",
        // 서버에서 생성
        "checkYn": "N",
        // UI 표시용
        "status": "준비",
        "fileSize": data[idx].size
      };
      fileInfoList.push(fileInfo);
    }
    var lastIdx = dlt_file.getRowCount();
    var totalFileCount = lastIdx + fileInfoList.length;
    dlt_file.insertJSON(lastIdx, fileInfoList);
    for (var idx = lastIdx; idx < totalFileCount; idx++) {
      grd_file.setCellClass(idx, "status", "progress");
    }
    grd_file.setFocusedCell(totalFileCount - 1, "FILE_SEQ", false);
  }
  scwin.setFileStatus();
};

/**
 * 현재 업로드된 파일 정보를 반환한다.
 */
scwin.getCurrentFileInfo = function () {
  var fileInfo = {
    fileCount: 0,
    fileSize: 0
  };
  var fileList = dlt_file.getAllJSON();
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
scwin.clearFiles = function () {
  dlt_file.removeAll();
  mpd_multiFileUpload.setMaxFileCount(scwin.option.maxFileCount);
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
  console.log("업로드 완료 데이터:", data);
  var newFileCount = data.length;
  for (var fileIdx = 0; fileIdx < newFileCount; fileIdx++) {
    var rowIdx = dlt_file.getMatchedIndex("fname", data[fileIdx].localFile);
    dlt_file.setBroadcast(false);
    for (var idx = 0; idx < rowIdx.length; idx++) {
      var fileInfo = dlt_file.getRowJSON(rowIdx[idx]);
      if (fileInfo.rowStatus === "C") {
        // FileUploadDefinerImpl에서 생성된 정보 사용
        var serverFilePath = scwin.generateServerFilePath(data[fileIdx]);
        console.log("serverFilePath: ", serverFilePath);
        dlt_file.setCellData(rowIdx[idx], "floc", serverFilePath);
        dlt_file.setCellData(rowIdx[idx], "status", "S");
        grd_file.refreshCell(rowIdx[idx], "fname");

        // dlt_file.setCellData(rowIdx[idx], "dataSeq", scwin.option.dataSeq);
        // dlt_file.setCellData(rowIdx[idx], "fileGrpSeq", scwin.option.fileGrpSeq);
        // dlt_file.setCellData(rowIdx[idx], "fileStoredPath", scwin.option.subDir);
        // dlt_file.setCellData(rowIdx[idx], "storedFileNm", data[fileIdx].file);
        // dlt_file.setCellData(rowIdx[idx], "fileSize", data[fileIdx].size);
        // grd_file.refreshCell(rowIdx[idx], "originFileNm");
      }
    }
    dlt_file.setBroadcast(true, true);
  }
  scwin.saveFileInfo();
};

/**
 * 서버 파일 경로 생성 (FileUploadDefinerImpl 방식)
 */
scwin.generateServerFilePath = function (uploadedFileData) {
  console.log("uploadedFileData: ", uploadedFileData);
  // subDir + UUID 파일명 형태로 생성
  var subDir = scwin.option.subDir + "/" + scwin.option.dataKey;
  var serverFileName = uploadedFileData.file; // UUID로 생성된 파일명

  if (subDir) {
    return "/" + subDir + "/" + serverFileName;
  } else {
    return "/" + serverFileName;
  }
};

/**
 * 파일 업로드 전에 파라미터 정보를 세팅한다.
 */
scwin.setUploadParam = function () {
  // TODO: 1개씩 저장안되는부분 여기서 확인해야됨.
  var fullSubDir = scwin.option.subDir + "/" + scwin.option.dataKey;
  mpd_multiFileUpload.setParam(0, "subDir", fullSubDir);
  var fileCount = mpd_multiFileUpload.getFileCount();
  for (var idx = 1; idx <= fileCount; idx++) {
    mpd_multiFileUpload.setParam(idx, "dataKey", scwin.option.dataKey);
    mpd_multiFileUpload.setParam(idx, "clsfct2", scwin.option.clsfct2);
    mpd_multiFileUpload.setParam(idx, "clsfct3", scwin.option.clsfct3);
    mpd_multiFileUpload.setParam(idx, "classType", scwin.option.classType);
  }
};

/**
 * 업로드 상태 표시 Display Formatter
 */
scwin.setDisplayStatus = function (value) {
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
  scwin.setFileStatus();
};

/**
 * 기존에 등록된 파일을 Double Click 클릭하면 파일다운로드가 동작함
 */
scwin.customFormatterFileNm = function (data, formattedData, rowIndex, colIndex) {
  var psnr = dlt_file.getCellData(rowIndex, "psnr");
  var floc = dlt_file.getCellData(rowIndex, "floc");
  var fname = dlt_file.getCellData(rowIndex, "fname");
  var deleteYn = dlt_file.getCellData(rowIndex, "deleteYn");

  // 삭제된 파일은 취소선 표시
  // if (deleteYn == "Y") {
  //     return "<span style='text-decoration: line-through; color: #999;'>" + fname + "</span>";
  // }
  var fileExtMatch = formattedData.match(/\.([0-9a-zA-Z]+)$/);
  var fileExt = fileExtMatch ? fileExtMatch[1] : ""; // 확장자만 추출

  var fileImage = gcm.CONTEXT_PATH + "/cm/images/common/ico_file_etc.svg"; // 기본 아이콘

  // 확장자별 아이콘 설정
  if (fileExt === "xls" || fileExt === "xlsx") {
    fileImage = gcm.CONTEXT_PATH + "/cm/images/common/ico_file_excel.svg";
  } else if (fileExt === "ppt" || fileExt === "pptx") {
    fileImage = gcm.CONTEXT_PATH + "/cm/images/common/ico_file_ppt.svg";
  }
  return "<img src='" + fileImage + "' style='width:16px; height:16px; vertical-align:middle; margin-right:5px;'>" + fname;

  // if (psnr && psnr > 0 && floc) {
  //     // 저장된 파일은 다운로드 링크
  //     return "<img src='" + fileImage + "' style='width:16px; height:16px; vertical-align:middle; margin-right:5px;'>" +
  //            "<a href='" + gcm.CONTEXT_PATH + "/file/download?floc=" + encodeURIComponent(floc) + "' target='_blank'>" + fname + "</a>";
  // } else {
  //     // 아직 저장되지 않은 파일
  //     return "<img src='" + fileImage + "' style='width:16px; height:16px; vertical-align:middle; margin-right:5px;'>" + fname;
  // }
};

/**
 * 파일 사이즈를 적절한 포맷으로 변환해서 반환한다.
 */
scwin.displayFileSize = function (value) {
  return com.num.formatByte($p, value);
};

/**
 * 파일 데이터 저장 후 콜백 함수
 */
scwin.sbm_saveFileList_submitdone = function (e) {
  console.log("서버 응답:", e.responseJSON);
  if (e.responseJSON) {
    var savedFileList = e.responseJSON.result.fileList;
    console.log("저장된 파일 목록:", savedFileList);

    // 서버에서 반환된 정보로 업데이트
    for (var i = 0; i < savedFileList.length; i++) {
      var savedFile = savedFileList[i];
      var rowIdx = dlt_file.getMatchedIndex("fname", savedFile.fname);
      if (rowIdx.length > 0) {
        dlt_file.setCellData(rowIdx[0], "psnr", savedFile.psnr);
        dlt_file.setCellData(rowIdx[0], "createDate", savedFile.createDate);
        dlt_file.setCellData(rowIdx[0], "floc", savedFile.floc);
        dlt_file.modifyRowStatus(rowIdx[0], "R");
        console.log("업데이트 후:", dlt_file.getRowJSON(rowIdx[0]));
      }
    }
    scwin.setFileStatus();
    dlt_file.removeRows(dlt_file.getDeletedIndex());
    dlt_file.reform();
    $p.emit("onFileUploadDone", true);
  } else {
    com.win.alert($p, "파일 저장에 실패했습니다: " + (e.responseJSON ? e.responseJSON.message : ""));
    $p.emit("onFileUploadDone", false);
  }
};

/**
 * 파일 아이디 가져오기 또는 파일 정보 반환 Submit Done 함수
 */
scwin.sbm_selectFile_submitdone = function (e) {
  if (e.responseJSON.dlt_file.length >= 0) {
    dlt_file.setJSON(e.responseJSON.dlt_file);
    scwin.setFileStatus();
  }
  mpd_multiFileUpload.removeAllFiles();
};

/**
 * 파일 업로드 과정에서 에러 발생 시 발생하는 이벤트 함수
 */
scwin.mpd_multiFileUpload_onerror = function (data) {
  com.win.alert($p, "파일 업로드에 실패했습니다.");
};

/**
 * 파일 업로드 과정에서 에러 발생 시 발생하는 이벤트 함수
 */
scwin.mpd_multiFileUpload_onerror = function (data) {
  com.win.alert($p, "파일 업로드에 실패했습니다.");
};

/**
 * @method
 * @name setDataSeq
 * @description 데이터 순번을 세팅하고, 기존에 업로드된 파일을 표시하는 함수
 * @param {string} dataKey 계약번호 (CLSFCT1)
 * @param {string} classType 파일 분류 (CLASS)
 * @returns 
 * @hidden N
 * @exception 
 * @example 
 */
scwin.setDataSeq = function (dataKey, classType) {
  if (com.util.isEmpty($p, dataKey) == false) {
    scwin.loadFileList(dataKey, classType);
  } else {
    scwin.clearFiles();
  }
};

/**
 * @method
 * @name undoFileUpload
 * @description 파일 추가 & 삭제 상태를 원복하는 함수
 * @param {string} dataSeq 데이터 순번 
 * @returns 
 * @hidden N
 * @exception 
 * @example 
 */
scwin.undoFileUpload = function (dataSeq) {
  dlt_file.undoAll();
  dlt_file.removeRows(dlt_file.getInsertedIndex());
  mpd_multiFileUpload.removeAllFiles();
};

/**
 * @method
 * @name startFileUpload
 * @description 파일 업로드를 실행하는 함수
 * @param 
 * @returns 
 * @hidden N
 * @exception 
 * @example 
 */
scwin.startFileUpload = function (dataKey) {
  // dataKey를 option에 저장하여 다른 함수에서도 사용할 수 있도록 함
  if (dataKey) {
    scwin.option.dataKey = dataKey;
  }
  try {
    if (mpd_multiFileUpload.getFileInfos().length > 0) {
      console.log("파일 업로드 시작");
      scwin.setUploadParam();
      mpd_multiFileUpload.startUpload();
    } else {
      scwin.saveFileInfo(dataKey);
    }
  } catch (ex) {
    console.error("파일 업로드 시작 오류:", ex);
  }
};

/**
 * @method
 * @name getUpdatedFile
 * @description 업데이트된 파일 정보를 반환하는 함수
 * @param 
 * @returns {string} option 파일 업로드 옵션 
 * @hidden N
 * @exception 
 * @example 
 */
scwin.getUpdatedFile = function () {
  return dlt_file.getModifiedJSON();
};

/**
 * @method
 * @name setFileSelectingButtonDisabled
 * @description 파일 선택 버튼을 상태를 제어함
 * @param {boolean} status 버튼 상태 ( true : 활성화, false : 비활성화) 
 * @returns 
 * @hidden N
 * @exception 
 * @example 
 */
scwin.setFileSelectingButtonDisabled = function (status) {
  btn_fileSelecting.setDisabled(false);
  mpd_multiFileUpload.setDisabled(false);
};

/**
 * @method
 * @name isModified
 * @description 추가하거나 삭제하려는 파일이 있는지 여부 검사
 * @param 
 * @returns {boolean} status 파일 변경 상태 ( true : 변경된 파일 있음, false : 변경된 파일 없음) 
 * @hidden N
 * @exception 
 * @example 
 */
scwin.isModified = function () {
  return com.data.isModified($p, dlt_file);
};

/**
 * 파일 정보를 DB에 저장한다.
 */
scwin.saveFileInfo = function (dataKey) {
  if (dlt_file.getModifiedJSON().length > 0) {
    // 저장 전 PSNR 및 기타 정보 설정
    var fileList = dlt_file.getAllJSON();
    var psnr = scwin.getNextPsnr();
    for (var i = 0; i < fileList.length; i++) {
      if (fileList[i].rowStatus == "C") {
        dlt_file.setCellData(i, "psnr", psnr);
        dlt_file.setCellData(i, "clsfct1", scwin.option.dataKey);
        dlt_file.setCellData(i, "clsfct2", scwin.option.clsfct2);
        dlt_file.setCellData(i, "clsfct3", scwin.option.clsfct3);
        dlt_file.setCellData(i, "classType", scwin.option.classType);
        psnr++;
      }
    }
    if (scwin.option.subDir && scwin.option.subDir.includes('BID')) {
      // 입찰 파일 T_BID_FILEUPLOAD에 저장
      com.sbm.execute($p, sbm_saveBidFileList);
    } else {
      // 그외 T_COM_FILEUPLOAD에 저장
      com.sbm.execute($p, sbm_saveFile);
    }
  } else {
    $p.emit("onFileUploadDone", true);
  }
};

/**
 * 다음 PSNR 생성
 */
scwin.getNextPsnr = function () {
  var dataKey = scwin.option.dataKey;
  var maxPsnr = 0;
  var fileList = dlt_file.getAllJSON();
  for (var i = 0; i < fileList.length; i++) {
    if (fileList[i].clsfct1 == dataKey && fileList[i].deleteYn != "Y") {
      var currentPsnr = parseInt(fileList[i].psnr) || 0;
      if (currentPsnr > maxPsnr) {
        maxPsnr = currentPsnr;
      }
    }
  }
  return maxPsnr + 1;
};

/**
 * @method
 * @name loadFileList
 * @description 파일 목록을 서버에서 조회하는 함수
 * @param {string} dataKey 계약번호 (CLSFCT1)
 * @param {string} classType 파일 분류 (CLASS)
 * @returns 
 * @hidden N
 * @exception 
 * @example 
 */
scwin.getFileList = function (dataKey) {
  if (dataKey) {
    dma_fileSearch.setJSON(dataKey);
    com.sbm.execute($p, sbm_getFileList);
  }
};
/**
 * @method
 * @name setFileList
 * @description 조회된 파일 목록을 설정하는 함수
 * @param {List(JSON)} fileList desc 
 * @returns 
 * @hidden N
 * @exception 
 * @example 
 */
scwin.setFileList = function (fileList) {
  if (fileList) {
    dlt_file.setJSON(fileList);
  }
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
  }
  return fileImage;
};
scwin.grd_file_oncelldblclick = function (row, col, colId) {
  let rowObject = this.getRowJSON(row);
  if (colId == "fname") {
    if (rowObject.floc && rowObject.fname) {
      let downloadUrl = gcm.CONTEXT_PATH + "/api/file/download" + "?filePath=" + encodeURIComponent(rowObject.floc) + "&fileName=" + encodeURIComponent(rowObject.fname);

      // 새 창에서 다운로드
      window.open(downloadUrl, '_blank');

      //dlt_file.setCellData(row, "checkYn", "Y");
    } else {
      com.win.alert($p, "파일 정보가 올바르지 않습니다.");
    }
  }
};
scwin.btn_fileDelete_onclick = function (e) {
  com.win.confirm($p, "삭제하시겠습니까?", function (res) {
    if (res.clickValue) {
      let checkedFile = grd_file.getCheckedIndex("chkYn");
      dlt_file.deleteRows(checkedFile);
      com.sbm.execute($p, sbm_saveBidFileList);
      dlt_file.removeRows(checkedFile);
    }
  });
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'',id:'',style:'width:100%;'},E:[{T:1,N:'xf:group',A:{class:'file-list-head',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'title',id:'',style:'margin-bottom:0;'},E:[{T:1,N:'w2:textbox',A:{class:'title1',id:'',label:'파일첨부',style:'margin-bottom:0;'}}]},{T:1,N:'xf:group',A:{id:'',class:'right',style:'position:relative;'},E:[{T:1,N:'w2:textbox',A:{class:'btn_cm ico-plus',for:'mpd_multiFileUpload',id:'btn_fileSelecting',label:'추가',style:''}},{T:1,N:'w2:textbox',A:{class:'btn_cm ico-trash',for:'mpd_multiFileUpload',id:'btn_fileDelete',label:'삭제',style:'','ev:onclick':'scwin.btn_fileDelete_onclick'}},{T:1,N:'w2:multiupload',A:{'ev:onComplete':'',maxcount:'','ev:onprogress':'scwin.mpd_multiFileUpload_onprogress',fireEventOnError:'',filter:'',mode:'html5_transparent','ev:ondone':'scwin.mpd_multiFileUpload_ondone','ev:onerror':'scwin.mpd_multiFileUpload_onerror',displaySizeUnit:'MB',action:'',style:'',wmode:'false',id:'mpd_multiFileUpload',maxsize:'1000000000',uploadButton:'',selectCallback:'scwin.selectCallback'}}]}]},{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'type-small',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',class:'wq_gvw',dataList:'data:dlt_file',defaultCellHeight:'26',disabledScrollHidden:'','ev:oncellclick':'','ev:onheaderclick':'',focusMode:'none',id:'grd_file',rowNumVisible:'',rowNumWidth:'',rowStatusHeaderValue:'상태',rowStatusVisible:'false',rowStatusWidth:'',scrollByColumn:'false',scrollByColumnAdaptive:'false',sortable:'false',style:'min-height:100px;',visibleRowNum:'5',wheelRows:'0',readOnlyTabIgnore:'',summary:'',readOnlyBackgroundImgCSS:'',hideHeader:'false',oddEvenColorDisplay:'false',rowMouseOver:'false','ev:oncelldblclick':'scwin.grd_file_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{id:'caption1',style:'',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{id:'header1',style:''},E:[{T:1,N:'w2:row',A:{id:'row1',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',fixColumnWidth:'true',id:'chk',inputType:'checkbox',removeBorderStyle:'false',style:'',value:'선택',width:'40',checkboxLabel:'선택'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column11',inputType:'text',removeBorderStyle:'false',style:'',value:'파일명',width:'350'}}]}]},{T:1,N:'w2:gBody',A:{id:'gBody1',style:''},E:[{T:1,N:'w2:row',A:{id:'row2',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'chkYn',inputType:'checkbox',removeBorderStyle:'false',width:'30',checkboxLabel:'선택',class:'',trueValue:'Y',falseValue:'N',allOption:'true',readOnly:'false'}},{T:1,N:'w2:column',A:{blockSelect:'false',customFormatter:'scwin.customFormatterFileNm',displayMode:'label',id:'fname',inputType:'text',readOnly:'true',removeBorderStyle:'false',textAlign:'left',width:'350'}}]}]}]}]}]}]}]}]})