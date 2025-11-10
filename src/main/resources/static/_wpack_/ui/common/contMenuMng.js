/*amd /ui/common/contMenuMng.xml 22677 0017d97ddc318bd5b65161b85626e91a7fe8e91d19bd477d3a5a52d2b20e2a57 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{id:'dlt_menu',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'chk',name:'선택',dataType:'text',ignoreStatus:'true'}},{T:1,N:'w2:column',A:{id:'menuCd',name:'메뉴코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'menuNm',name:'메뉴명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'menuLevel',name:'메뉴레벨',dataType:'number'}},{T:1,N:'w2:column',A:{id:'parentMenuCd',name:'부모메뉴코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'programGroupCd',name:'프로그램그룹코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'programGroupNm',name:'프로그램그룹명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'programCd',name:'프로그램코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'programNm',name:'프로그램명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'useYn',name:'사용여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'note',name:'비고',dataType:'text'}},{T:1,N:'w2:column',A:{id:'sortOrder',name:'메뉴정렬순서',dataType:'number'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'type',name:'name1',dataType:'text'}},{T:1,N:'w2:key',A:{id:'content',name:'name2',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{id:'dlt_menuSearchItem',baseNode:'list',saveRemovedData:'true',repeatNode:'map'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'menuNm',name:'name1',dataType:'text'}},{T:1,N:'w2:column',A:{id:'menuCd',name:'name2',dataType:'text'}},{T:1,N:'w2:column',A:{id:'parentMenuNm',name:'name3',dataType:'text'}},{T:1,N:'w2:column',A:{id:'menuLevel',name:'name4',dataType:'number'}},{T:1,N:'w2:column',A:{id:'parentMenuCd',name:'name5',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_searchMenu',ref:'data:json,dma_search',target:'data:json,dlt_menu',action:'/system/menu/searchMenu',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_searchMenu_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_menuSearchItem',ref:'',target:'data:json,{"id":"dlt_menuSearchItem","key":"dlt_menu"}',action:'/system/menu/searchMenu',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveMenu',ref:'data:json,[{"action":"modified","id":"dlt_menu"},"dma_search"]',target:'data:json,dlt_menu',action:'/system/menu/saveMenu',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중 입니다...','ev:submit':'','ev:submitdone':'scwin.sbm_saveMenu_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){/**
 * 초기 스크립트 수행 함수 정의
 * sbm_menuSearchItem은 검색박스에 검색어들을 나열한다.
 */
scwin.onpageload = function () {
  com.sbm.execute($p, sbm_menuSearchItem, {});
  com.win.setEnterKeyEvent($p, tbl_search, scwin.btn_search_onclick);
  com.util.setGridViewDelCheckBox($p, [grd_menu]);
  com.data.setChangeCheckedDc($p, dlt_menu);
};

/**
 * 화면 초기화 데이터가 모두 로딩되면 발생하는 이벤트
 */
scwin.ondataload = function () {
  scwin.btn_search_onclick();
};

/**
 * 조회된 건수와 조직 레벨에 따른 메뉴명, 부모메뉴명의 폰트색을 변경한다.
 * Level 1 :  #E74C3C (붉은색)
 * Level 2 :  #1FCC25 (초록색)
 * Level 3 :  #348FE2 (파란색)
 */
scwin.setFontFormat = function (data, fData, rowIndex, colIndex) {
  var realRowIndex = grd_menu.getRealRowIndex(rowIndex);
  var val_level = dlt_menu.getCellData(realRowIndex, "menuLevel");
  if (val_level == "1") {
    grd_menu.setCellColor(realRowIndex, "menuNm", "#E74C3C");
    grd_menu.setCellColor(realRowIndex, "parentMenuNm", "#E74C3C");
  } else if (val_level == "2") {
    grd_menu.setCellColor(realRowIndex, "menuNm", "#1FCC25");
    grd_menu.setCellColor(realRowIndex, "parentMenuNm", "#1FCC25");
  } else if (val_level == "3") {
    grd_menu.setCellColor(realRowIndex, "menuNm", "#348FE2");
    grd_menu.setCellColor(realRowIndex, "parentMenuNm", "#348FE2");
  }
  return fData;
};

/**
 * 검색항목(selectBox)의 내용이 변경되었을 때 실행된다 
 */
scwin.sbx_ChoiceBox_onviewchange = function (info) {
  if (info.newValue == "MENU_CD") {
    acb_autoChoiceBox.setNodeSet("data:dlt_menuSearchItem", "menuCd", "menuCd");
    sbx_menuLevel.hide();
    acb_autoChoiceBox.show("");
  } else if (info.newValue == "MENU_NM") {
    acb_autoChoiceBox.setNodeSet("data:dlt_menuSearchItem", "menuNm", "menuNm");
    sbx_menuLevel.hide();
    acb_autoChoiceBox.show("");
  } else if (info.newValue == "PARENT_MENU_CD") {
    acb_autoChoiceBox.setNodeSet("data:dlt_menuSearchItem", "parentMenuNm", "parentMenuNm");
    sbx_menuLevel.hide();
    acb_autoChoiceBox.show("");
  } else if (info.newValue == "MENU_LEVEL") {
    acb_autoChoiceBox.hide();
    sbx_menuLevel.show("");
  }
};

/**
 * 메뉴 조회 버튼시 발생하며, 조건에 따른 메뉴 리스트를 조회한다.
 */
scwin.btn_search_onclick = function () {
  if (sbx_ChoiceBox.getValue() == "MENU_LEVEL") {
    dma_search.set("content", sbx_menuLevel.getValue());
  } else {
    dma_search.set("content", acb_autoChoiceBox.getValue());
  }
  com.sbm.execute($p, sbm_searchMenu);
};

/**
 * 메뉴 조회 버튼 콜백메소드
 */
scwin.sbm_searchMenu_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    spn_menuCnt.setValue(grd_menu.getTotalRow());
  }
};

/**
 * 메뉴관리 등록 버튼 클릭
 */
scwin.btn_addMenu_onclick = function () {
  var menu_cnt = dlt_menu.getTotalRow();
  if (menu_cnt == 0) {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00022"));
    return;
  }
  if (grd_menu.getFocusedRealRowIndex() === -1) {
    grd_menu.setFocusedCell(0, "menuCd");
  }
  var currMenuNm = dlt_menu.getCellData(grd_menu.getFocusedRealRowIndex(), "menuNm");
  var currMenuLevel = com.num.parseInt($p, dlt_menu.getCellData(grd_menu.getFocusedRealRowIndex(), "menuLevel"));
  if (menu_cnt != 0 && grd_menu.getFocusedRowIndex() == -1) {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00029"));
  } else {
    if (currMenuLevel < 3) {
      scwin.selectLevel(currMenuNm);
    } else {
      scwin.equalLevel();
    }
  }
};

/**
 * 메뉴레벨이 1 또는 2일 경우에 실행되는 함수
 * Yes, No에 따라서 하위에 만들 것인지, 동일한 레벨로 만들 것인지 결정한다.
 */
scwin.selectLevel = function (returnValue) {
  com.win.confirm($p, returnValue + com.data.getMessage($p, "MSG_CM_00030"), "scwin.selectLevelCallbak");
};
scwin.selectLevelCallbak = function (res) {
  if (res.clickValue === true) {
    scwin.lowerLevel();
  } else {
    scwin.equalLevel();
  }
};

/**
 * 하위 레벨의 노드에 메뉴를 추가한다.(포커스가 잡혔는데 depth가 1~2일 경우)
 */
scwin.lowerLevel = function () {
  var focusedRowIndex = grd_menu.getFocusedRealRowIndex();
  var parentMenuCd = dlt_menu.getCellData(focusedRowIndex, "menuCd");
  var menuLevel = com.num.parseInt($p, dlt_menu.getCellData(focusedRowIndex, "menuLevel")) + 1;
  var sortOrder = 1;
  var insertRowIndex = scwin.getInsertRowIndex(parentMenuCd);
  if (insertRowIndex === -1) {
    insertRowIndex = focusedRowIndex + 1;
  }
  var menuCd = scwin.getInsertRowMenuCd(parentMenuCd, menuLevel, true);
  var insertJson = [{
    "menuCd": menuCd,
    "parentMenuCd": parentMenuCd,
    "menuLevel": menuLevel,
    "sortOrder": sortOrder
  }];
  dlt_menu.insertJSON(insertRowIndex, insertJson);
  dlt_menu.setCellData(insertRowIndex, "useYn", 'Y');
  grd_menu.setFocusedCell(insertRowIndex, "menuNm", true);
};

/**
 * 새로 추가되는 메뉴의 메뉴 코드를 반환한다. ( MENU_LEVEL 3일 경우 하위메뉴 생성 )
 */
scwin.getInsertRowMenuCd = function (parentMenuCd, menuLevel, isBottom) {
  var menuCdArr = dlt_menu.getMatchedColumnData("parentMenuCd", parentMenuCd, "menuCd", true, 0, dlt_menu.getTotalRow());
  if (menuCdArr.length > 0) {
    var lastMenuCd = menuCdArr[menuCdArr.length - 1];
    var nodeIndex = (menuLevel - 1) * 3;
    var preNodeCd = lastMenuCd.substr(nodeIndex, 3);
    var newNodeCd = com.str.lpad($p, com.num.parseInt($p, preNodeCd) + 1, 3, "0");
    return lastMenuCd.substr(0, nodeIndex) + lastMenuCd.substr(nodeIndex).replace(preNodeCd, newNodeCd);
  } else {
    if (isBottom) {
      var nodeIndex = parentMenuCd.indexOf("000");
      return parentMenuCd.substr(0, nodeIndex) + parentMenuCd.substr(nodeIndex).replace("000", "001");
    } else {
      var nodeIndex = parentMenuCd.indexOf("000");
      var preNodeCd = parentMenuCd.substr(nodeIndex, 3);
      var newNodeCd = com.str.lpad($p, com.num.parseInt($p, preNodeCd) + 1, 3, "0");
      return parentMenuCd.substr(0, nodeIndex) + parentMenuCd.substr(nodeIndex).replace(preNodeCd, newNodeCd);
    }
  }
};

/**
 * 새로 추가되는 메뉴로 RowIndex를 반환한다.
 */
scwin.getInsertRowIndex = function (parentMenuCd) {
  var rowIndexArr = dlt_menu.getMatchedIndex("parentMenuCd", parentMenuCd, true, 0, dlt_menu.getTotalRow());
  var rowIdx = "";
  if (rowIndexArr.length > 0) {
    var lastIndex = rowIndexArr[rowIndexArr.length - 1];
    var rowIdx = dlt_menu.getMatchedIndex("parentMenuCd", dlt_menu.getRowJSON(lastIndex).menuCd, true, 0, dlt_menu.getTotalRow());
    if (rowIdx == "") {
      rowIdx = dlt_menu.getMatchedIndex("menuCd", dlt_menu.getRowJSON(lastIndex).menuCd, true, 0, dlt_menu.getTotalRow());
    }
    var lastMenuCd = dlt_menu.getCellData(rowIdx[rowIdx.length - 1], "menuCd");
    var rowIndex = scwin.getInsertRowIndex(lastMenuCd);
    if (rowIndex !== -1) {
      return rowIndex;
    } else {
      return rowIdx[rowIdx.length - 1] + 1;
    }
  } else {
    return -1;
  }
};

/**
 * 같은 레벨의 노트에 메뉴를 추가한다.
 */
scwin.equalLevel = function () {
  var focusedRowIndex = grd_menu.getFocusedRealRowIndex();
  var parentMenuCd = dlt_menu.getCellData(focusedRowIndex, "parentMenuCd");
  var rowIndexArr = dlt_menu.getMatchedIndex("parentMenuCd", parentMenuCd, true, 0, dlt_menu.getTotalRow());
  var menuLevel = com.num.parseInt($p, dlt_menu.getCellData(rowIndexArr[rowIndexArr.length - 1], "menuLevel"));
  var sortOrder = com.num.parseInt($p, dlt_menu.getCellData(rowIndexArr[rowIndexArr.length - 1], "sortOrder")) + 1;
  var insertRowIndex = scwin.getInsertRowIndex(parentMenuCd);
  var menuCd = scwin.getInsertRowMenuCd(parentMenuCd, menuLevel, false);
  var insertJson = [{
    "menuCd": menuCd,
    "parentMenuCd": parentMenuCd,
    "menuLevel": menuLevel,
    "sortOrder": sortOrder
  }];
  dlt_menu.insertJSON(insertRowIndex, insertJson);
  dlt_menu.setCellData(insertRowIndex, "useYn", 'Y');
  grd_menu.setFocusedCell(insertRowIndex, "menuNm", true);
};

/**
 * 메뉴관리 리스트에서 취소 버튼클릭시 데이타를 이전 상태로 바꾸고 추가된 것들은 삭제한다.
 */
scwin.btn_cancelMenu_onclick = function () {
  com.data.undoGridView($p, grd_menu);
};

/**
 * 업데이트(입력, 수정 삭제)된 메뉴 데이터를 저장한다.
 */
scwin.btn_saveMenu_onclick = function () {
  var valMenuInfo = [{
    id: "menuNm",
    mandatory: true
  }];
  if (com.data.isModified($p, dlt_menu)) {
    if (com.data.validateGridView($p, grd_menu, valMenuInfo)) {
      com.win.confirm($p, com.data.getMessage($p, "MSG_CM_00031"), function (res) {
        if (res.clickValue === true) {
          com.sbm.execute($p, sbm_saveMenu);
        }
      });
    }
  } else {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00032"));
  }
};

/**
 * 프로그램을 선택하기 위한 프로그램 검색창을 실행한다.
 */
scwin.grd_menu_ontextimageclick = function (row, col) {
  var data = {
    program: dlt_menu.getCellData(row, "programNm"),
    callbackFn: "scwin.callbackProgramSearch"
  };
  var options = {
    id: "ProgramSearchPopup",
    popupName: "프로그램 목록 조회",
    modal: true,
    width: 960,
    height: 450
  };
  com.win.openPopup($p, "/ui/BM/BM004P01.xml", options, data);
};

/**
 * 프로그램 검색 콜백 처리 함수
 */
scwin.callbackProgramSearch = function (data) {
  var rowIndex = dlt_menu.getRowPosition();
  dlt_menu.setBroadcast(false);
  dlt_menu.setCellData(rowIndex, "programCd", data.programCd);
  dlt_menu.setCellData(rowIndex, "programNm", data.programNm);
  dlt_menu.setCellData(rowIndex, "programGroupCd", data.programGroupCd);
  dlt_menu.setCellData(rowIndex, "programGroupNm", data.programGroupNm);
  dlt_menu.setBroadcast(true, true);
};
scwin.grd_menu_oneditkeyup = function (info) {
  if (info.keyCode == 13 && info.colID == "programNm") {
    scwin.grd_menu_ontextimageclick(info.rowIndex, info.colIndex);
  }
};
scwin.grd_menu_oncellclick = function (row, col) {
  var colId = grd_menu.getColumnID(col);

  // useYn 컬럼을 Check할 경우 자신 하위의 Row에 대한 체크 또는 해제 처리한다.
  if (colId == "useYn") {
    var newValue = false;
    if (dlt_menu.getCellData(row, colId) == "Y") {
      newValue = true;
    }
    dlt_menu.setBroadcast(false);
    scwin.setGridViewRowCheckBox(grd_menu, row, col, newValue);
    scwin.checkParentColumn(grd_menu, row, col, newValue);
    dlt_menu.setBroadcast(true, true);
  }
};

/**
 * DrillDown이 적용된 GridView에서 CheckBox를 클릭할 경우 자신의 하위의 Row도 체크 또는 해제되도록 처리한다.
 */
scwin.setGridViewRowCheckBox = function (gridViewObj, rowIndex, colIndex, newValue) {
  var rowIndexArr = gridViewObj.getChildrenRowIndexArray(rowIndex);
  for (var idx in rowIndexArr) {
    var childRowIndexArr = gridViewObj.getChildrenRowIndexArray(rowIndexArr[idx]);
    if (childRowIndexArr.length > 0) {
      scwin.setGridViewRowCheckBox(gridViewObj, rowIndexArr[idx], colIndex, newValue);
    } else {
      gridViewObj.setCellChecked(rowIndexArr[idx], colIndex, newValue);
    }
  }
  gridViewObj.setCellChecked(rowIndex, colIndex, newValue);
};

/** 
 * 자식 Row가 체크되었는데 부모 Row가 체크되지 않았다면 체크되도록 한다.
 */
scwin.checkParentColumn = function (gridViewObj, rowIndex, colIndex, newValue) {
  if (newValue) {
    var rowIndex = gridViewObj.getParentRowIndex(rowIndex);
    if (rowIndex > -1) {
      gridViewObj.setCellChecked(rowIndex, colIndex, newValue);
      scwin.checkParentColumn(gridViewObj, rowIndex, colIndex, newValue);
    }
  }
};
scwin.btn_excelMenu_onclick = function () {
  com.data.downloadGridViewExcel($p, grd_menu);
};
scwin.sbm_saveMenu_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    scwin.btn_search_onclick();
  }
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'w2:textbox',A:{id:'',label:'메뉴관리',style:'',class:'title2'}},{T:1,N:'xf:group',A:{class:'shbox',id:'tbl_search',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox_inner',id:'',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'768',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:450px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'검색항목',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{ref:'data:dma_search.type',submenuSize:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',chooseOption:'',disabled:'false',style:'width:100px;margin-right:10px;',allOption:'',id:'sbx_ChoiceBox',class:'',direction:'auto','ev:onviewchange':'scwin.sbx_ChoiceBox_onviewchange'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'메뉴명'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'MENU_NM'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'메뉴코드'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'MENU_CD'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'부모메뉴명'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'PARENT_MENU_CD'}]}]},{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'메뉴레벨'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'MENU_LEVEL'}]}]}]}]},{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'true',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'sbx_menuLevel',ref:'',renderType:'native',style:'width:150px;display: none;',submenuSize:'auto','ev:onblur':'',chooseOptionLabel:'-전체-'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_menuSearchItem'},E:[{T:1,N:'xf:label',A:{ref:'menuLevel'}},{T:1,N:'xf:value',A:{ref:'menuLevel'}}]}]}]},{T:1,N:'w2:autoComplete',A:{allOption:'true',caseSensitive:'false',chooseOption:'',chooseOptionLabel:'',chooseOptionValue:'',class:'',displayMode:'label',editType:'select',emptyItem:'',emptyValue:'','ev:onchange':'','ev:onviewchange':'',id:'acb_autoChoiceBox',interactionMode:'',noResult:'useData',ref:'',search:'start',selectedData:'',style:'width:300px;',submenuSize:'auto',textAlign:'left',useKeywordHighlight:'false'},E:[{T:1,N:'w2:choices',E:[{T:1,N:'w2:itemset',A:{nodeset:'data:dlt_menuSearchItem'},E:[{T:1,N:'w2:label',A:{ref:'menuNm'}},{T:1,N:'w2:value',A:{ref:'menuNm'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'',id:'btn_search',style:'',type:'button','ev:onclick':'scwin.btn_search_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'dfbox'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'fr'},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_menuCnt',label:'',style:'display:none;'}},{T:1,N:'xf:trigger',A:{type:'button',style:'',id:'btn_addMenu',class:'btn_cm row_add','ev:onclick':'scwin.btn_addMenu_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'추가'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm',id:'btn_cancelMenu',style:'',type:'button','ev:onclick':'scwin.btn_cancelMenu_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'취소'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel',id:'btn_excelMenu',style:'',type:'button',disabled:'','ev:onclick':'scwin.btn_excelMenu_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'type-small gvwbox wq_flx',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',class:'wq_gvw',dataList:'data:dlt_menu','ev:oncellclick':'scwin.grd_menu_oncellclick','ev:oneditkeyup':'scwin.grd_menu_oneditkeyup','ev:onrowindexchange':'','ev:ontextimageclick':'scwin.grd_menu_ontextimageclick',fixedColumnWithHidden:'true',id:'grd_menu',ignoreCellClick:'false',rowNumVisible:'',rowStatusHeaderValue:'상태',rowStatusVisible:'true',rowStatusWidth:'',scrollByColumn:'false',style:'height:243px;',useShiftKey:'true',keepDefaultColumnWidth:'true',autoFitMinWidth:'1024',sortable:'false',defaultCellHeight:'26'},E:[{T:1,N:'w2:header',A:{id:'header1',style:''},E:[{T:1,N:'w2:row',A:{id:'row2',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',fixColumnWidth:'true',id:'chk',inputType:'checkbox',width:'40',checkboxLabel:'선택'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column16',inputType:'text',value:'메뉴코드',width:'79'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column11',inputType:'text',value:'메뉴명',width:'214',class:'req'}},{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'column19',inputType:'text',textAlign:'center',value:'프로그램분류',width:'113'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'column26',inputType:'text',value:'프로그램',width:'197'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'column24',inputType:'text',value:'사용여부',width:'60'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'column22',inputType:'text',value:'비고',width:'171'}}]}]},{T:1,N:'w2:gBody',A:{id:'gBody4',style:''},E:[{T:1,N:'w2:row',A:{id:'row5',style:''},E:[{T:1,N:'w2:column',A:{blockSelect:'false',displayMode:'label',id:'chk',inputType:'checkbox',width:'40',checkboxLabel:'선택'}},{T:1,N:'w2:column',A:{blockSelect:'false',customFormatter:'scwin.setFontFormat',displayMode:'label',hidden:'false',id:'menuCd',inputType:'text',readOnly:'true',width:'79'}},{T:1,N:'w2:column',A:{blockSelect:'false',class:'req',depthColumn:'menuLevel',depthType:'div',displayMode:'label',id:'menuNm',inputType:'drilldown',showDepth:'3',textAlign:'left',width:'214'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'programGroupCd',inputType:'text',readOnly:'true',textAlign:'left',viewType:'icon',width:'113'},E:[{T:1,N:'w2:choices',E:[{T:1,N:'w2:itemset',A:{nodeset:'data:dlt_linkMenu'},E:[{T:1,N:'w2:label',A:{ref:'menuLevel'}},{T:1,N:'w2:value',A:{ref:'menuLevel'}}]}]}]},{T:1,N:'w2:column',A:{blockSelect:'false',id:'programNm',imageHeight:'14',imageSrc:'../../cm/images/base/g_btn_search.png',imageWidth:'15',inputType:'textImage',textAlign:'left',viewType:'icon',width:'197'}},{T:1,N:'w2:column',A:{blockSelect:'false',falseValue:'N',id:'useYn',inputType:'checkbox',trueValue:'Y',valueType:'other',width:'60',checkboxLabel:'선택'}},{T:1,N:'w2:column',A:{blockSelect:'false',id:'note',inputType:'text',width:'171'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'btn-area',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue',id:'btn_saveMenu',style:'',type:'button','ev:onclick':'scwin.btn_saveMenu_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]}]}]}]}]}]})