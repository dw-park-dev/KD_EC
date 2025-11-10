/*amd /ui/certMng/kdCertReg.xml 14820 59a3421e1ae185c26eaf2398a3c1860a7d1d213478afb9ee7ec75ba86400cf8c */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'w2:MSA'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{id:'dlt_certKd',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'companyId',name:'회사',dataType:'text'}},{T:1,N:'w2:column',A:{id:'companyNm',name:'회사명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'psnr',name:'일련번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'signkeyKd',name:'공인인증번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'name',name:'등록자',dataType:'text'}},{T:1,N:'w2:column',A:{id:'createDate',name:'등록일',dataType:'text'}},{T:1,N:'w2:column',A:{id:'useYn',name:'사용여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'delYn',name:'삭제',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{id:'dlt_company',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:oncelldatachange':''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'companyId',name:'회사',dataType:'text'}},{T:1,N:'w2:column',A:{id:'companyNm',name:'회사명',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_certKdReg'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'companyId',name:'companyId',dataType:'text'}},{T:1,N:'w2:key',A:{id:'psnr',name:'psnr',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signkeyKd',name:'signkeyKd',dataType:'text'}},{T:1,N:'w2:key',A:{id:'createId',name:'createId',dataType:'text'}},{T:1,N:'w2:key',A:{id:'createDate',name:'createDate',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'companyId',name:'empNo',dataType:'text'}},{T:1,N:'w2:key',A:{id:'companyNm',name:'empNo',dataType:'text'}},{T:1,N:'w2:key',A:{id:'empNo',name:'empNo',dataType:'text'}},{T:1,N:'w2:key',A:{id:'deptCd',name:'deptCd',dataType:'text'}},{T:1,N:'w2:key',A:{id:'deptNm',name:'deptNm',dataType:'text'}},{T:1,N:'w2:key',A:{id:'currentPage',name:'현재페이지',dataType:'text',defaultValue:'1'}},{T:1,N:'w2:key',A:{id:'pageSize',name:'페이지출력개수',dataType:'text',defaultValue:'15'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_totalCnt'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'totalCnt',name:'총개수',dataType:'number'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getCompanyList',ref:'data:json,dma_search',target:'data:json,dlt_company',action:'/api/common/getCompanyList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getCompanyList_submitdone',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_getCertKdList',ref:'data:json,dma_search',target:'data:json,["dlt_certKd", "dma_totalCnt"]',action:'/api/cert/getCertKdList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getCertKdList_submitdone',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveCertSignkeyKd',ref:'data:json,{"action":"modified","id":"dma_certKdReg"}',target:'',action:'/api/cert/saveCertSignkeyKd',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_saveCertSignkeyKd_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_saveCertKdList',ref:'data:json,{"action":"modified","id":"dlt_certKd"}',target:'',action:'/api/cert/saveCertKdList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveCertKdList_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{lazy:'false',type:'text/javascript'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.param = com.data.getParameter($p);
scwin.authenticationResolve = null;
scwin.onpageload = function () {
  com.sbm.execute($p, sbm_getCompanyList);
  if (gcm.user.authorities != "10000") {
    tbl_search.hide();
  }
};

/**
 * 화면 초기화 데이터가 모두 로딩되면 발생하는 이벤트
 */
scwin.ondataload = function () {
  scwin.btn_search_onclick();
};
scwin.btn_search_onclick = function () {
  com.sbm.execute($p, sbm_getCertKdList);
};
scwin.btn_excel_onclick = function (e) {
  let options = {
    fileName: "경동 공인인증서"
  };
  com.data.downloadGridViewExcel($p, grd_certKd, options);
};
scwin.btn_cert_onclick = function (e) {
  com.win.confirm($p, "공인인증서를 등록 하시겠습니까? (사업자공인인증 필수사용)", function (res) {
    if (res.clickValue) {
      if (gcm.user.authorities != "10000") {
        dma_certKdReg.set("companyId", gcm.user.companyId);
      } else {
        if (com.util.isEmpty($p, dma_certKdReg.get("companyId"))) {
          com.win.alert($p, "회사를 먼저 선택하세요");
          return;
        }
      }
      scwin.authentication().then(async function (res) {
        console.log("첫 번째 시도 res===== ", res);
        if (!res || !res.signerDN) {
          // 두 번째 시도
          console.log("두 번째 번째 시도 res===== ", res);
          return scwin.authentication();
        }
        return res;
      }).then(async function (res) {
        if (!res || !res.signerDN) {
          // 두 번째 시도
          console.log("세 번째 번째 시도 res===== ", res);
          return scwin.authentication();
        }
        return res;
      }).then(function (res) {
        if (!res || !res.signerDN) {
          com.win.alert($p, "공인인증에 실패했습니다.");
          return;
        }
        dma_certKdReg.set("signkeyKd", res.signerDN);
        dma_certKdReg.set("createId", gcm.user.memberId);
        com.sbm.execute($p, sbm_saveCertSignkeyKd);
      });
    }
  });
};
scwin.sbm_saveCertSignkeyKd_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, e.responseJSON.result.MESSAGE);
    com.sbm.execute($p, sbm_getCertKdList);
  }
};
scwin.authentication = function (param) {
  return new Promise(function (resolve) {
    scwin.authenticationResolve = resolve;
    let popup = window.open('', 'popupChk', 'width=500, height=700, top=100, left=100, fullscreen=no, menubar=no, status=no, toolbar=no, titlebar=yes, location=no, scrollbar=no');
    try {
      popup.focus();
      let form = document.createElement('form');
      form.method = 'post';
      form.action = "https://auth2.kdiwin.com/MagicLine4Web/MagicLine4Web/Certification.jsp";
      form.target = 'popupChk';
      let inputs = [{
        name: 'vendorCD',
        value: dma_certKdReg.get("companyId")
      },
      // 회사코드 필수 (이게 없으면 폐기라고 나옴)
      {
        name: 'CONTENT_NO',
        value: ""
      },
      // 계약관리번호
      {
        name: 'CONTENT_TYPE',
        value: ""
      },
      // 계약업무
      {
        name: 'actionURL',
        value: `${location.origin}/chk_sdr_success`
      } // TODO: pdw 운영서버 주소로 변경해야함
      ];
      inputs.forEach(item => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = item.name;
        input.value = item.value;
        form.appendChild(input);
      });

      // 로깅
      console.log('=== Form HTML ===');
      console.log(form.outerHTML);
      document.body.appendChild(form);
      form.submit();
      form.parentElement.removeChild(form);
      window.removeEventListener('message', scwin.authenticationCallback);
      window.addEventListener('message', scwin.authenticationCallback);
    } catch (e) {
      popup.close();
      com.win.alert($p, "팝업이 차단되었습니다.차단을 해제하고 다시 시도하시거나,직접 열기 버튼을 클릭하여 진행해 주세요." + e.message);
      resolve(null);
    }
  });
};
scwin.authenticationCallback = function (res) {
  scwin.authenticationResolve(res.data);
};
scwin.sbx_company_onviewchange = function (info) {
  dma_certKdReg.set("companyId", info.newValue);
};
scwin.btn_save_onclick = function (e) {
  if (com.data.isModified($p, dlt_certKd)) {
    com.win.confirm($p, "저장하시겠습니까?", function (res) {
      if (res.clickValue === true) {
        com.sbm.execute($p, sbm_saveCertKdList);
      }
    });
  } else {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00032"));
  }
};
scwin.sbm_saveCertKdList_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "저장되었습니다.");
    com.sbm.execute($p, sbm_getCertKdList);
  }
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox',id:'tbl_search',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox_inner',id:'',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'768',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:100px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:210px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'회사',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'true',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'sbx_company',ref:'data:dma_search.companyId',style:'width:200px;',submenuSize:'auto',chooseOptionLabel:'선택하세요.','ev:onviewchange':'scwin.sbx_company_onviewchange'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_company'},E:[{T:1,N:'xf:label',A:{ref:'companyNm'}},{T:1,N:'xf:value',A:{ref:'companyId'}}]}]}]}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'','ev:onclick':'scwin.btn_search_onclick',id:'btn_search',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'dfbox',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'fr',id:'',style:''},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_totalCnt',label:'0',style:'',dataType:'number',displayFormat:'#,###',ref:'data:dma_totalCnt.totalCnt'}},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'건',style:''}},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-auth','ev:onclick':'scwin.btn_cert_onclick',id:'btn_cert',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'공인인증등록'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel',id:'btn_excel',style:'',type:'button',disabled:'','ev:onclick':'scwin.btn_excel_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{adaptiveThreshold:'',class:'type-small',id:'',style:''},E:[{T:1,N:'w2:gridView',A:{autoFit:'allColumn',class:'wq_gvw',dataList:'data:dlt_certKd','ev:oncellclick':'','ev:oneditkeyup':'',copyType:'native',fixedColumnWithHidden:'true',id:'grd_certKd',ignoreCellClick:'false',rowNumVisible:'true',rowStatusWidth:'',scrollByColumn:'false',style:'height:243px;',useShiftKey:'true',keepDefaultColumnWidth:'true',autoFitMinWidth:'1024',sortable:'false',defaultCellHeight:'26',rowNumHeaderValue:'No.',readOnly:'true',oddEvenColorDisplay:'false'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'60',inputType:'text',style:'',id:'column6',value:'회사',displayMode:'label'}},{T:1,N:'w2:column',A:{textAlign:'left',width:'80',inputType:'text',style:'',id:'column5',value:'회사명',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'80',inputType:'text',style:'',id:'column4',value:'일련번호',displayMode:'label'}},{T:1,N:'w2:column',A:{textAlign:'left',width:'350',inputType:'text',style:'',id:'column3',value:'공인인증번호',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'60',inputType:'text',style:'',id:'column2',value:'등록자',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column1',value:'등록일',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column10',value:'사용여부',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column11',value:'삭제',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'companyId',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{textAlign:'left',width:'70',inputType:'text',style:'',id:'companyNm',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'psnr',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{textAlign:'left',width:'70',inputType:'text',style:'',id:'signkeyKd',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'name',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'calendar',style:'',id:'createDate',value:'',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'70',inputType:'radio',style:'',id:'useYn',value:'',displayMode:'label',checkboxLabel:'선택',defaultValue:'N',falseValue:'N',trueValue:'Y',valueType:'other',readOnly:'false',radioLabel:'선택'}},{T:1,N:'w2:column',A:{width:'70',inputType:'checkbox',style:'',id:'delYn',value:'',displayMode:'label',checkboxLabel:'선택',defaultValue:'N',falseValue:'N',trueValue:'Y',valueType:'other',readOnly:'false'}}]}]}]},{T:1,N:'xf:group',A:{class:'btn-area',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue','ev:onclick':'scwin.btn_save_onclick',id:'trigger1',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]}]}]}]}]}]}]})