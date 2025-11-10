/*amd /ui/certMng/ptnrCertReg.xml 14090 c11851c02172194b0dcfc44bfb857853588c50a6fce39a0fe7d8e857175552b1 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',A:{},E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_certPartnerReg'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'partnerId',name:'partnerId',dataType:'text'}},{T:1,N:'w2:key',A:{id:'psnr',name:'psnr',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contBiz',name:'contBiz',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signkeyKd',name:'signkeyKd',dataType:'text'}},{T:1,N:'w2:key',A:{id:'createId',name:'createId',dataType:'text'}},{T:1,N:'w2:key',A:{id:'createDate',name:'createDate',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_certPartnerDtl',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'partnerId',name:'partnerId',dataType:'text'}},{T:1,N:'w2:column',A:{id:'partnerClass',name:'partnerClass',dataType:'text'}},{T:1,N:'w2:column',A:{id:'psnr',name:'일련번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'signkeyKd',name:'공인인증번호',dataType:'text'}},{T:1,N:'w2:column',A:{id:'createDate',name:'등록일',dataType:'text'}},{T:1,N:'w2:column',A:{id:'useYn',name:'사용여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'delYn',name:'삭제',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_totalCntPartner'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'totalCnt',name:'총개수',dataType:'number'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_dtlSearch'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'partnerId',name:'partnerId',dataType:'text'}},{T:1,N:'w2:key',A:{id:'partnerClass',name:'partnerClass',dataType:'text'}},{T:1,N:'w2:key',A:{id:'fromDate',name:'시작일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'toDate',name:'종료일',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_excelCertPartnerDtl',repeatNode:'map',saveRemovedData:'true',style:''},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{dataType:'text',id:'psnr',name:'일련번호'}},{T:1,N:'w2:column',A:{dataType:'text',id:'signkeyKd',name:'공인인증번호'}},{T:1,N:'w2:column',A:{dataType:'text',id:'createDate',name:'등록일'}},{T:1,N:'w2:column',A:{dataType:'text',id:'useYn',name:'사용여부'}},{T:1,N:'w2:column',A:{dataType:'text',id:'delYn',name:'삭제'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getCertPartnerDtl',ref:'data:json,dma_dtlSearch',target:'data:json,["dlt_certPartnerDtl","dma_totalCntPartner"]',action:'/api/cert/getCertPartnerDtl',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중..','ev:submit':'','ev:submitdone':'scwin.sbm_getCertPartnerDtl_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveCertSignkeyPartner',ref:'data:json,dma_certPartnerReg',target:'',action:'/api/cert/saveCertSignkeyPartner',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_saveCertSignkeyPartner_submitdone',abortTrigger:''}},{T:1,N:'xf:submission',A:{id:'sbm_saveCertPartnerDtl',ref:'data:json,{"action":"modified","id":"dlt_certPartnerDtl"}',target:'',action:'/api/cert/saveCertPartnerDtl',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submitdone':'scwin.sbm_saveCertPartnerDtl_submitdone','ev:submiterror':'',abortTrigger:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.param = com.data.getParameter($p);
scwin.authenticationResolve = null;
scwin.onpageload = function () {
  dma_dtlSearch.set('partnerId', gcm.user.partnerCd);
  dma_dtlSearch.set('partnerClass', gcm.user.loginType);
};

/**
 * 화면 초기화 데이터가 모두 로딩되면 발생하는 이벤트
 */
scwin.ondataload = function () {
  scwin.btn_search_onclick();
};
scwin.btn_search_onclick = function () {
  com.sbm.execute($p, sbm_getCertPartnerDtl);
};
scwin.btn_cert_onclick = function (e) {
  com.win.confirm($p, "공인인증서를 등록 하시겠습니까? (사업자공인인증 필수사용)", function (res) {
    if (res.clickValue) {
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

        // 성공 시 처리
        dma_certPartnerReg.set("signkeyKd", res.signerDN);
        dma_certPartnerReg.set("createId", gcm.user.partnerCd);
        // dma_certPartnerReg.set("createDate", WebSquare.date.dateAdd(WebSquare.date.getCurrentServerDate("yyyyMMdd")));

        com.sbm.execute($p, sbm_saveCertSignkeyPartner);
      }).catch(function (error) {
        console.error("인증 처리 중 오류 발생:", error);
        com.win.alert($p, "인증 처리 중 오류가 발생했습니다.");
      });
    }
  });
};
scwin.sbm_saveCertSignkeyPartner_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, e.responseJSON.result.MESSAGE);
    com.sbm.execute($p, sbm_getCertPartnerDtl);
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
        value: gcm.user.partnerCd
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
      } // TODO: 운영서버 주소로 변경해야함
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
  console.log("just res ====", res);
  scwin.authenticationResolve(res.data);
};
scwin.btn_save_onclick = function (e) {
  if (com.data.isModified($p, dlt_certPartnerDtl)) {
    com.win.confirm($p, "저장하시겠습니까?", function (res) {
      if (res.clickValue === true) {
        com.sbm.execute($p, sbm_saveCertPartnerDtl);
      }
    });
  } else {
    com.win.alert($p, com.data.getMessage($p, "MSG_CM_00032"));
  }
};
scwin.sbm_saveCertPartnerDtl_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.alert($p, "저장되었습니다.");
    com.sbm.execute($p, sbm_getCertPartnerDtl);
  }
};
scwin.btn_excel_onclick = function (e) {
  dlt_excelCertPartnerDtl.setJSON(dlt_certPartnerDtl.getAllJSON());
  var options = {
    common: {
      fileName: "공인인증등록(협력사).xlsx",
      showProcess: true,
      autoSizeColumn: true
    },
    excelInfo: [{
      dataListId: "dlt_excelCertPartnerDtl",
      headerColor: "#DBEEF3"
    }]
  };
  com.data.downloadMultipleDataList($p, options);
};
}}}]},{T:1,N:'w2:require',A:{as:'udc_fromToCalendar',type:'page',variableClone:'true',src:'/cm/udc/fromToCalendar.xml'}}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'sub_contents flex_gvw',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'shbox',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'',id:'tbl_search',style:''},E:[{T:1,N:'xf:group',A:{adaptive:'layout',adaptiveThreshold:'900',class:'w2tb tb',id:'',style:'width:100%;',tagname:'table'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{style:'width:120px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'width:180px;',tagname:'col'}},{T:1,N:'xf:group',A:{style:'',tagname:'col'}}]},{T:1,N:'xf:group',A:{style:'',tagname:'tr'},E:[{T:1,N:'xf:group',A:{class:'w2tb_th ',style:'',tagname:'th'},E:[{T:1,N:'w2:textbox',A:{class:'',id:'',label:'등록일',style:''}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:select1',A:{allOption:'',appearance:'minimal',chooseOption:'',class:'',direction:'auto',disabled:'false',disabledClass:'w2selectbox_disabled',id:'sbx_grpCd',ref:'',renderType:'native',style:'width:150px;display: none;',submenuSize:'auto'},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:itemset',A:{nodeset:'data:dlt_commonSearchItem'},E:[{T:1,N:'xf:label',A:{ref:'grpCd'}},{T:1,N:'xf:value',A:{ref:'grpCd'}}]}]}]},{T:1,N:'w2:udc_fromToCalendar',A:{refStDt:'fromDate',refDataMap:'dma_search',style:'',id:'cal_fromTo',refEdDt:'toDate',mandatory:'true'}}]},{T:1,N:'xf:group',A:{class:'w2tb_td',style:'',tagname:'td'},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm sch',disabled:'','ev:onclick':'scwin.btn_search_onclick',id:'',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'조회'}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'dfbox',id:'',style:''},E:[{T:1,N:'xf:group',A:{class:'fr',id:'',style:''},E:[{T:1,N:'w2:textbox',A:{class:'sum',id:'spn_totalCnt',label:'0',style:'',dataType:'number',displayFormat:'#,###',ref:'data:dma_totalCntPartner.totalCnt'}},{T:1,N:'w2:textbox',A:{class:'',id:'',label:'건',style:''}},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-auth','ev:onclick':'scwin.btn_cert_onclick',id:'btn_cert',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'공인인증등록'}]}]},{T:1,N:'xf:trigger',A:{class:'btn_cm ico-excel',id:'btn_excel',style:'',type:'button',disabled:'','ev:onclick':'scwin.btn_excel_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'엑셀다운로드'}]}]}]}]},{T:1,N:'xf:group',A:{id:'',class:'type-small',style:'margin-bottom:30px;'},E:[{T:1,N:'w2:gridView',A:{rowStatusWidth:'',rowNumVisible:'true',checkReadOnlyOnCut:'',keepDefaultColumnWidth:'true',adaptive:'',id:'grd_certPartner',class:'wq_gvw',captionTitle:'','ev:oncellclick':'',scrollByColumnAdaptive:'false',rowStatusVisible:'false',copyType:'native',dataList:'data:dlt_certPartnerDtl',style:'min-height:450px;',useCtrlKey:'false',fixedRightColumn:'0',autoFitMinWidth:'1024',oddEvenColorDisplay:'false',scrollXNative:'true',autoFit:'allColumn',rowNumHeaderValue:'No.',readOnly:'true'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'100',inputType:'text',id:'psnr',value:'일련번호',displayMode:'label',fixColumnWidth:'true'}},{T:1,N:'w2:column',A:{width:'200',inputType:'text',id:'signkeyKd',value:'공인인증번호',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'150',inputType:'text',id:'createDate',value:'등록일',displayMode:'label',fixColumnWidth:'true'}},{T:1,N:'w2:column',A:{width:'50',inputType:'text',id:'useYn',value:'사용여부',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'50',inputType:'text',id:'delYn',value:'삭제',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{width:'100',inputType:'text',id:'psnr',displayMode:'label'}},{T:1,N:'w2:column',A:{textAlign:'left',width:'200',inputType:'text',id:'signkeyKd',displayMode:'label'}},{T:1,N:'w2:column',A:{width:'150',inputType:'calendar',id:'createDate',displayMode:'label'}},{T:1,N:'w2:column',A:{displayMode:'label',id:'useYn',inputType:'radio',width:'50',valueType:'other',trueValue:'Y',falseValue:'N',defaultValue:'N',readOnly:'false',checkboxLabel:'선택',radioLabel:'선택'}},{T:1,N:'w2:column',A:{displayMode:'label',id:'delYn',inputType:'checkbox',width:'50',valueType:'other',trueValue:'Y',falseValue:'N',defaultValue:'N',readOnly:'false',checkboxLabel:'선택'}}]}]}]},{T:1,N:'xf:group',A:{class:'btn-area',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn_cm btn-blue','ev:onclick':'scwin.btn_save_onclick',id:'btn_save',style:'',type:'button'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'저장'}]}]}]}]}]}]}]}]})