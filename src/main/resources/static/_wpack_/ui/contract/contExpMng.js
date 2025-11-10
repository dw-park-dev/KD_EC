/*amd /ui/contract/contExpMng.xml 4287 0cd1f0e6da87ac6332adab9676d582ad0049b4549231500b15b1004e4b19a067 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{id:'dlt_contExpCnt',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'contToDay',name:'날짜',dataType:'text'}},{T:1,N:'w2:column',A:{id:'contCnt',name:'건수',dataType:'text'}},{T:1,N:'w2:column',A:{id:'contCntNm',name:'건수명',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'month',name:'회사명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'empNo',name:'회사명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'deptCd',name:'현재페이지',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getContExpCntList',ref:'data:json,dma_search',target:'data:json,["dlt_contExpCnt"]',action:'/api/contract/getContExpCntList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getContExpCntList_submitdone'}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){// TODO: grd_bidMst 더블 클릭 시 FrmBidMasterA 파일 오픈

scwin.onpageload = function () {
  dma_search.set("month", WebSquare.date.getCurrentServerDate("yyyyMM"));
};

/**
 * 화면 초기화 데이터가 모두 로딩되면 발생하는 이벤트
 */
scwin.ondataload = function () {
  com.sbm.execute($p, sbm_getContExpCntList);
};
scwin.sbm_getContExpCntList_submitdone = function (e) {};
scwin.shc_cal_onclick = function (dateInfo) {
  console.log(dateInfo);
  if (dateInfo.end || dateInfo.start) {
    let formattedDate = dateInfo.start.toISOString().slice(0, 10).replace(/-/g, '');
    let pageJsonArr = gcm.menuComp.getMatchedJSON("SRC_PATH", "/ui/contract/contList.xml");
    let pageData = pageJsonArr[0];
    console.log(pageJsonArr);
    let data = {
      contExpDay: formattedDate,
      empNo: gcm.user.memberId,
      deptCd: gcm.user.deptCd
    };
    com.win.openMenu($p, pageData.MENU_NM, pageData.SRC_PATH, pageData.MENU_CD, data, null);
  }
};
scwin.shc_cal_onheaderbtnclick = function (buttonInfo) {
  dma_search.set("month", buttonInfo.date.substring(0, 6));
  com.sbm.execute($p, sbm_getContExpCntList);
};
scwin.btn_search_onclick = function (e) {
  shc_cal.setEventPause("onclick", true);
  shc_cal.gotoCalendar(dma_search.get("month") + "01");
  shc_cal.setEventPause("onclick", false);
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox',id:'',style:''},E:[{T:1,N:'w2:inputCalendar',A:{class:'',id:'cal_month',style:'width: 150px;height: 23px;',calendarValueType:'yearMonth',ref:'data:dma_search.month','ev:ondateselect':'scwin.cal_month_ondateselect','ev:onmonthselect':'scwin.cal_month_onmonthselect'}},{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'','ev:onclick':'scwin.btn_search_onclick',id:'btn_search',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]},{T:1,N:'xf:group',A:{id:'',class:'',style:''},E:[{T:1,N:'w2:scheduleCalendar',A:{dataList:'data:dlt_contExpCnt',defaultDate:'',editable:'false',startColumn:'contToDay',endColumn:'contToDay',eventLimit:'true',eventOrderColumn:'',headerLeftBtn:'true',headerRightBtn:'true',headerTitle:'true',id:'shc_cal',idColumn:'contCnt',includeScheduleEnd:'false',ioFormat:'yyyyMMdd',lang:'ko',nextDayThreshold:'',selectable:'false',style:'width: 100%;height: 700px;',themeColumn:'',timeFormat:'',titleColumn:'contCntNm',tooltipDisplay:'',version:'3.6','ev:onclick':'scwin.shc_cal_onclick',defaultView:'month','ev:onheaderbtnclick':'scwin.shc_cal_onheaderbtnclick'}}]}]}]}]}]})