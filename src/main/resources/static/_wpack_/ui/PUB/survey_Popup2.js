/*amd /ui/PUB/survey_Popup2.xml 8725 df0f654e18d97ad7f40702d521096a019e745601388459dd2dffd98417da6aec */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_chartData_1',repeatNode:'data',style:'',valueAttribute:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'type',name:'type'}},{T:1,N:'w2:column',A:{dataType:'text',id:'value',name:'value'}}]},{T:1,N:'w2:data',A:{use:'true',xmlns:''},E:[{T:1,N:'w2:row',E:[{T:1,N:'type',E:[{T:4,cdata:'마동석'}]},{T:1,N:'value',E:[{T:4,cdata:'12'}]}]},{T:1,N:'w2:row',E:[{T:1,N:'type',E:[{T:4,cdata:'유지태'}]},{T:1,N:'value',E:[{T:4,cdata:'110'}]}]},{T:1,N:'w2:row',E:[{T:1,N:'type',E:[{T:4,cdata:'티모시 살라메'}]},{T:1,N:'value',E:[{T:4,cdata:'46'}]}]},{T:1,N:'w2:row',E:[{T:1,N:'type',E:[{T:4,cdata:'홍길동'}]},{T:1,N:'value',E:[{T:4,cdata:'20'}]}]},{T:1,N:'w2:row',E:[{T:1,N:'type',E:[{T:4,cdata:'김태희'}]},{T:1,N:'value',E:[{T:4,cdata:'70'}]}]}]}]},{T:1,N:'w2:dataList',A:{id:'dataList2',baseNode:'list',saveRemovedData:'true',repeatNode:'map',valueAttribute:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'label',name:'label',dataType:'text'}},{T:1,N:'w2:column',A:{id:'x',name:'x',dataType:'text'}},{T:1,N:'w2:column',A:{id:'y',name:'y',dataType:'text'}},{T:1,N:'w2:column',A:{id:'z',name:'z',dataType:'text'}}]},{T:1,N:'w2:data',A:{use:'true'},E:[{T:1,N:'w2:row',E:[{T:1,N:'label',E:[{T:4,cdata:'마동석'}]},{T:1,N:'x',E:[{T:4,cdata:'15'}]},{T:1,N:'y',E:[{T:4,cdata:'15'}]}]},{T:1,N:'w2:row',E:[{T:1,N:'label',E:[{T:4,cdata:'유지태'}]},{T:1,N:'x',E:[{T:4,cdata:'23'}]},{T:1,N:'y',E:[{T:4,cdata:'25'}]}]},{T:1,N:'w2:row',E:[{T:1,N:'label',E:[{T:4,cdata:'티모시 살라메'}]},{T:1,N:'x',E:[{T:4,cdata:'30'}]},{T:1,N:'y',E:[{T:4,cdata:'35'}]},{T:1,N:'z',E:[{T:4,cdata:'50'}]}]},{T:1,N:'w2:row',E:[{T:1,N:'label',E:[{T:4,cdata:'양동근'}]},{T:1,N:'x',E:[{T:4,cdata:'40'}]},{T:1,N:'y',E:[{T:4,cdata:'45'}]},{T:1,N:'z',E:[{T:4,cdata:'70'}]}]},{T:1,N:'w2:row',E:[{T:1,N:'label',E:[{T:4,cdata:'김희선'}]},{T:1,N:'x',E:[{T:4,cdata:'80'}]},{T:1,N:'y',E:[{T:4,cdata:'55'}]},{T:1,N:'z',E:[{T:4,cdata:'100'}]}]}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_boardDtl',ref:'data:json,dma_search',target:'data:json,["dma_boardDetail","dlt_boardFileList","dlt_boardRelpyList","dma_boardPrevNext","dlt_boardReceptionList"]',action:'/board/getBoardDetail',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중입니다.','ev:submit':'','ev:submitdone':'scwin.sbm_boardDtl_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){/**
 * 초기 스크립트 수행 함수 정의
 */
scwin.onpageload = function () {
  cht_exam2.setChartAttribute({
    "showValues": "1",
    // 막대 옆의 value 표시
    "ValueFontSize": "30",
    // 막대 옆의 value 폰트 사이즈        
    //"baseFontSize" : "20" // x, y축 폰트 사이즈 (전체 폰트 사이즈)
    "labelFontSize": "50",
    // y축 폰트 사이즈 
    "maxBarHeight": "10" // bar 굵기
  });

  /* 요청후 전달받은 내용 */
  const options = {
    "paletteColors": "#00A2C8",
    showBorder: "0",
    "showValues": "1",
    // 막대 옆의 value 표시
    "ValueFontSize": "12",
    // 막대 옆의 value 폰트 사이즈
    "numberSuffix": "명",
    "valueBgColor": "#f7f7f7",
    // 회색 배경
    "valueBorderColor": "#eaedf0",
    // 테두리 색
    "valueBorderPadding": "4",
    // 값과 테두리 간 간격
    "valueFontColor": "#000000",
    // 폰트 색상
    "valuePadding": "10",
    valueBorderRadius: "4",
    "baseFontSize": "15",
    // x, y축 폰트 사이즈 (전체 폰트 사이즈)

    plotGradientColor: "#27AE61",
    usePlotGradientColor: "1",
    //"labelFontSize" : "15", // y축 폰트 사이즈
    "maxBarHeight": "15" // bar 굵기
  };
  chart1.setChartAttribute(options);
  chart1.setChartColumnRef('data:dataList2', 'label', "[['x','y'],[{'id':'z','linethickness':'1'}]]");
  chart1.draw();
};

/**
 * 닫기
 */
scwin.btn_close_onclick = function (e) {
  com.win.closePopup($p);
};
}}}]},{T:1,N:'style',A:{type:'text/css'},E:[{T:4,cdata:'.right-type div{background:#f2f2f2!important}'}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'pop_contents',id:'',style:''},E:[{T:1,N:'xf:group',A:{id:'',class:'popup-head'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'title'},E:[{T:1,N:'xf:group',A:{id:'',class:'tit'},E:[{T:1,N:'w2:textbox',A:{tagname:'strong',style:'',id:'',label:'설문결과',ref:''}}]}]},{T:1,N:'xf:group',A:{class:'',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn-popup-close',id:'btn_close',style:'',type:'button','ev:onclick':'scwin.btn_close_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'닫기'}]}]}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'board-head'},E:[{T:1,N:'w2:textbox',A:{tagname:'p',style:'',id:'',label:'영업관리팀',class:'label3',ref:''}},{T:1,N:'w2:textbox',A:{tagname:'h2',style:'',id:'',label:'경동 CF에 어울리는 모델 설문조사',class:'subj',ref:''}},{T:1,N:'xf:group',A:{id:'',class:'etc'},E:[{T:1,N:'xf:group',A:{id:'',class:'left'},E:[{T:1,N:'xf:group',A:{id:'',class:'',tagname:'div'},E:[{T:1,N:'xf:image',A:{src:'/cm/images/common/ico_time.svg',style:'margin-right:4px;',id:''}},{T:1,N:'w2:textbox',A:{id:'',label:'2025-03-24 ~ 종료 시간 없음',style:'',tagname:'span',ref:''}}]},{T:1,N:'xf:group',A:{class:'',id:'',tagname:'div',style:''},E:[{T:1,N:'xf:image',A:{id:'',src:'/cm/images/common/ico_ppl.svg',style:'margin-right:4px;'}},{T:1,N:'w2:textbox',A:{id:'',label:'총 참여',ref:'',style:'',tagname:'span'}},{T:1,N:'w2:textbox',A:{id:'',label:'339',ref:'',style:'margin-left:8px;',tagname:'span'}}]}]},{T:1,N:'xf:group',A:{style:'',id:'',class:'right'},E:[{T:1,N:'xf:trigger',A:{style:'',id:'',type:'button',class:'btn-excel'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀 다운로드'}]}]}]}]}]},{T:1,N:'xf:group',A:{tagname:'div',style:'',class:'board-view'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'4'}]}]},{T:1,N:'xf:group',A:{class:'survey-wrap',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'shead',id:'',style:''},E:[{T:1,N:'w2:textbox',A:{id:'',label:'Survey',ref:'',style:'',tagname:'h3'}}]},{T:1,N:'xf:group',A:{class:'sbody',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'title',id:'',style:''},E:[{T:1,N:'w2:textbox',A:{id:'',label:'1. 다음중, 경동 나비엔 광고 모델로 적합한 인물은?',ref:'',style:'',tagname:'h4'}},{T:1,N:'xf:group',A:{id:'',class:'re'},E:[{T:1,N:'xf:group',A:{id:''},E:[{T:1,N:'w2:textbox',A:{ref:'',tagname:'span',style:'',id:'',label:'답변'}},{T:1,N:'w2:textbox',A:{id:'',label:'328',ref:'',style:'',tagname:'strong'}}]},{T:1,N:'xf:group',A:{id:'',style:''},E:[{T:1,N:'w2:textbox',A:{id:'',label:'미답변',ref:'',style:'',tagname:'span'}},{T:1,N:'w2:textbox',A:{id:'',label:'8',ref:'',style:'',tagname:'strong'}}]}]}]},{T:1,N:'xf:group',A:{class:'chart-box',id:'',style:''},E:[{T:1,N:'w2:fusionchart',A:{runflashAt:'IE6,IE7,IE8',labelNode:'',seriesColumns:'',valueNode:'',seriesNode:'',chartType:'Bar2D',drawType:'javascript',style:'height: 300px;min-width:200px;',id:'chart1'}},{T:1,N:'w2:fusionchart',A:{labelNode:'type',ref:'data:dlt_chartData_1',seriesColumns:'[[\'value\']]',chartType:'Bar2D',drawType:'javascript',style:'height: 300px;min-width:200px;',id:'cht_exam1',plotColor:'#27AE61'}},{T:1,N:'w2:textbox',A:{id:'',label:'퍼블:D-DRM 차트 가져옴.. 우측 숫자는? 인스웨이브 요청중..(fill 에 그라데이션X)',ref:'',style:'',tagname:'h4'}},{T:1,N:'w2:fusionchart',A:{drawType:'javascript',ref:'data:dlt_chartData_1',id:'cht_exam2',seriesType:'advanced',style:'height:400px;',chartType:'msBar2d',labelNode:'type',seriesColumns:'[[\'value\']]',plotColor:'#27AE61',displayData:'true'}},{T:1,N:'xf:group',A:{id:'',style:'',class:'capt'},E:[{T:1,N:'w2:textbox',A:{id:'',label:'경동  CF 적합한 모델',ref:'',style:'',tagname:'span'}}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'btn-area right',id:'',style:'margin-bottom:40px;'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue ',id:'',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'제출'}]}]}]}]}]}]}]})