/*amd /ui/contract/ptnrContReg.xml 36757 155ebb8e3d4b7fab7f29c5d2b0e9052f354bce9293c0df271cace0f21faeaec6 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'w2:MSA'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_contReg',firstSet:'true'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'contMsgNo',name:'관리번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contNo',name:'관련문서번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contSts',name:'계약상태',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contBiz',name:'계약업무',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contKind',name:'계약유형',dataType:'text'}},{T:1,N:'w2:key',A:{id:'autoRenewYn',name:'자동연장여부',dataType:'text'}},{T:1,N:'w2:key',A:{id:'autoAlarmKind',name:'만료통보',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contSecrty',name:'문서 보안등급',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contSubject',name:'계약명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contId',name:'회사아이디',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contIdNm',name:'경동',dataType:'text'}},{T:1,N:'w2:key',A:{id:'companyNm',name:'경동',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contBizNo',name:'사업자번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contAddress',name:'주소',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contRep',name:'대표자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPerson',name:'계약담당',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPersonNm',name:'계약담당',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contDept',name:'담당부서',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contDeptNm',name:'담당부서명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contDeptTel',name:'부서 전화번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contCurntPerson',name:'현재담당',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contCurntPersonNm',name:'현재담당',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contCenterId',name:'지역코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerId',name:'계약 거래처코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerNm',name:'협력업체',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerAddr',name:'거래처 주소',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerZip',name:'거래처 우편번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerRep',name:'거래처 대표자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerBizNo',name:'거래처 사업자번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerTel',name:'거래처 전화번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerHp',name:'거래처 휴대폰번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerFax',name:'거래처 팩스번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerBizNm',name:'거래처 업종',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contDay',name:'작성일자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contFromDay',name:'계약기간',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contToDay',name:'계약기간',dataType:'text'}},{T:1,N:'w2:key',A:{id:'formatContFromDay',name:'계약기간',dataType:'text'}},{T:1,N:'w2:key',A:{id:'formatContToDay',name:'계약기간',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signkeyKd',name:'경동 공인인증키',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signKdEmp',name:'경동 인증 담당자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signKdDate',name:'경동 공인인증일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signkeyPartner',name:'거래처 공인인증키',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signPartner',name:'인증 거래처코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signPartnerDate',name:'거래처 공인인증일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signkeyCnclKd',name:'경동 공인인증키 취소?',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signKdCnclEmp',name:'경동 취소담당자?',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signKdCnclDate',name:'경동 취소일자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signkeyCnclPartner',name:'거래처 공인인증키 취소?',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signCnclPartner',name:'취소 거래처코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'signCnclPtnrDate',name:'취소일자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'remark',name:'비고',dataType:'text'}},{T:1,N:'w2:key',A:{id:'deleteYn',name:'삭제여부',dataType:'text'}},{T:1,N:'w2:key',A:{id:'updateId',name:'수정자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'updateDate',name:'수정일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'createId',name:'등록자',dataType:'text'}},{T:1,N:'w2:key',A:{id:'createDate',name:'등록일',dataType:'text'}},{T:1,N:'w2:key',A:{id:'docuYn',name:'문서여부',dataType:'text',defaultValue:'N'}},{T:1,N:'w2:key',A:{id:'confirmYn',name:'수정가능여부',dataType:'text'}},{T:1,N:'w2:key',A:{id:'empNo',name:'empNo',dataType:'text'}},{T:1,N:'w2:key',A:{id:'partnerYn',name:'협력사여부',dataType:'text',defaultValue:'Y'}},{T:1,N:'w2:key',A:{id:'contKdOk',name:'contKdOk',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerOk',name:'contPartnerOk',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_contPartnerAuth',firstSet:'true'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'contMsgNo',name:'관리번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'contPartnerId',name:'contPartnerId',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_search',firstSet:'true'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'contMsgNo',name:'관리번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'partnerId',name:'partnerId',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',id:'dlt_file',repeatNode:'map',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'clsfct1',name:'boardIdx',dataType:'text'}},{T:1,N:'w2:column',A:{id:'clsfct2',name:'',dataType:'text'}},{T:1,N:'w2:column',A:{id:'clsfct3',name:'',dataType:'text'}},{T:1,N:'w2:column',A:{id:'classType',name:'유형(전자계약AA/전자입찰BB/공지사항CC)',dataType:'text'}},{T:1,N:'w2:column',A:{id:'psnr',name:'psnr',dataType:'text'}},{T:1,N:'w2:column',A:{id:'floc',name:'저장위치',dataType:'text'}},{T:1,N:'w2:column',A:{id:'fname',name:'파일명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'deleteYn',name:'삭제여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'createDate',name:'등록일',dataType:'text'}},{T:1,N:'w2:column',A:{id:'checkYn',name:'checkYn',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_fileSearch'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'clsfct1',name:'clsfct1',dataType:'text'}},{T:1,N:'w2:key',A:{id:'clsfct2',name:'clsfct2',dataType:'text'}},{T:1,N:'w2:key',A:{id:'clsfct3',name:'clsfct2',dataType:'text'}},{T:1,N:'w2:key',A:{id:'classType',name:'classType',dataType:'text'}},{T:1,N:'w2:key',A:{id:'psnr',name:'psnr',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_getContMstDtl',ref:'data:json,dma_search',target:'data:json,dma_contReg',action:'/api/contract/getContMstDtl',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getContMstDtl_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_getEditPartnerAuth',ref:'data:json,dma_search',target:'data:json,dma_contPartnerAuth',action:'/api/contract/getEditPartnerAuth',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_getEditPartnerAuth_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_saveCertContMst',ref:'data:json,{"action":"modified","id":"dma_contReg"}',target:'',action:'/api/contract/saveCertContMst',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_saveCertContMst_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_saveCancelContMst',ref:'data:json,{"action":"modified","id":"dma_contReg"}',target:'',action:'/api/contract/saveCancelContMst',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'저장중...','ev:submit':'','ev:submiterror':'','ev:submitdone':'scwin.sbm_saveCancelContMst_submitdone'}},{T:1,N:'xf:submission',A:{id:'sbm_getFileList',ref:'data:json,dma_fileSearch',target:'data:json,dlt_file',action:'/api/file/getFileList',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',customHandler:'',mode:'asynchronous',processMsg:'조회중입니다.','ev:submit':'','ev:submitdone':'scwin.sbm_getFileList_submitdone','ev:submiterror':'',abortTrigger:''}},{T:1,N:'xf:submission',A:{abortTrigger:'',action:'/api/file/saveFileList',customHandler:'',encoding:'UTF-8',errorHandler:'','ev:submit':'','ev:submitdone':'scwin.sbm_saveFile_submitdone','ev:submiterror':'',id:'sbm_saveFile',instance:'',mediatype:'application/json',method:'post',mode:'asynchronous',processMsg:'',ref:'data:json,dlt_file',replace:'',target:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{lazy:'false',type:'text/javascript'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.param = com.data.getParameter($p);
scwin.authenticationResolve = null;
scwin.onpageload = function () {
  if (scwin.param != null) {
    dma_search.setJSON(scwin.param);
    com.sbm.execute($p, sbm_getContMstDtl);
  }
  var codeOptions = [{
    "code": "AABIZK",
    "compID": "sbx_contKind"
  }, {
    "code": "AASTSS",
    "compID": "sbx_contSts"
  }];
  com.data.setElecContCommonCode($p, codeOptions);
};
scwin.btn_onclick = function (type) {
  if (type == "CERT") {
    // 공인인증
    scwin.certContract();
  } else if (type == "CANCEL") {
    // 계약해지
    scwin.cancelContract();
  } else {
    scwin.print();
  }
};
scwin.certContract = function (e) {
  com.win.confirm($p, "공인인증 하시겠습니까? (사업자공인인증 필수사용)", function (res) {
    if (res.clickValue) {
      if (!validateEmptyDoc) {
        return;
      }
      if (!validateEditPartnerAuth) {
        return;
      }
      if (dma_contReg.get("contBiz") == "ZZ") {
        com.win.alert($p, "공인인증이 필요없는 계약서입니다. 계약완료로 진행");
        return;
      }
      let valInfo = [{
        id: "contMsgNo",
        mandatory: true
      }, {
        id: "contSts",
        mandatory: true,
        valFunc: function (value) {
          // B : 당사확인
          if (!["B"].includes(value)) {
            return "계약서상태가 당사확인 일때만 공인인증 가능합니다.";
          }
        }
      }];
      if (!com.data.validateGroup($p, tbl_contReg, valInfo)) {
        return;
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

        // 성공 시 처리
        dma_contReg.set("signPartnerDate", res.certi_dt);
        dma_contReg.set("signkeyPartner", res.signerDN);
        com.sbm.execute($p, sbm_saveCertContMst);
      }).catch(function (error) {
        console.error("인증 처리 중 오류 발생:", error);
        com.win.alert($p, "인증 처리 중 오류가 발생했습니다.");
      });
    }
  });
};
scwin.sbm_saveCertContMst_submitdone = function (e) {
  if (e.responseJSON.result.STATUS == "F") {
    com.win.alert($p, "등록된 공인인증서가 아닙니다. 공인인증서 등록하고 사용여부를 확인하세요.");
  } else {
    com.win.alert($p, "공인인증이 정상처리되었습니다.");
    com.sbm.execute($p, sbm_getContMstDtl);
  }
};
scwin.cancelContract = function (e) {
  com.win.confirm($p, "계약해지 하시겠습니까? (사업자공인인증 필수사용)", function (res) {
    if (res.clickValue) {
      if (!validateEmptyDoc) {
        return;
      }
      if (!validateEditPartnerAuth) {
        return;
      }
      let valInfo = [{
        id: "contMsgNo",
        mandatory: true
      }, {
        id: "contSts",
        mandatory: true,
        valFunc: function (value) {
          // E : 당사계약해지
          if (!["E"].includes(value)) {
            return "당사계약해지 상태일때만 가능합니다." + dma_contReg.get("contMsgNo");
          }
        }
      }];
      if (!com.data.validateGroup($p, tbl_contReg, valInfo)) {
        return;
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

        // 성공 시 처리
        dma_contReg.set("signCnclPtnrDate", res.certi_dt);
        dma_contReg.set("signkeyCnclPartner", res.signerDN);
        com.sbm.execute($p, sbm_saveCancelContMst);
      }).catch(function (error) {
        console.error("인증 처리 중 오류 발생:", error);
        com.win.alert($p, "인증 처리 중 오류가 발생했습니다.");
      });
    }
  });
};
scwin.sbm_saveCancelContMst_submitdone = function (e) {
  if (e.responseJSON.dma_contReg.STATUS == "F") {
    com.win.alert($p, "등록된 공인인증서가 아닙니다. 공인인증서 등록하고 사용여부를 확인하세요.");
  } else {
    com.win.alert($p, "계약해지가 정상처리되었습니다.");
    com.sbm.execute($p, sbm_getContMstDtl);
  }
};
scwin.print = function (e) {
  com.win.confirm($p, "계약서를 출력 하시겠습니까?", function (res) {
    if (res.clickValue) {
      if (dma_contReg.get("contSts") != "D") {
        com.win.alert($p, "계약완료 상태 일때만 출력가능합니다.");
        return;
      }
      if (dma_contReg.get("contBiz") == "SD") {
        showOnPopup({
          data: {
            id: 'EC_' + 'SDREPORT',
            ozrParam: {
              'data': dlt_file.getAllJSON(),
              'info': dma_contReg.getJSON()
            }
          }
        });
      } else {
        showOnPopup({
          data: {
            id: 'EC_' + 'ZZREPORT',
            ozrParam: {
              'data': dlt_file.getAllJSON(),
              'info': dma_contReg.getJSON()
            }
          }
        });
      }
    }
  });
};
const showOnPopup = function (option) {
  // SNOP 개발 SSL 반영으로 인해 SRM 운영 OZ Viewer로 사용하기로 협의함(김소형 매니저)_2024.05.13
  // const url = 'http://172.28.52.11:8080/oz80/sample/viewer.jsp';
  const url = 'https://srmozr.kdiwin.com/oz80/sample/viewer.jsp';
  /* const url = globalScope.activeProfile === 'prod'?
          'https://srmozr.kdiwin.com/oz80/sample/viewer.jsp'
          :'http://172.28.52.11:8080/oz80/sample/viewer.jsp';
  */
  return new Promise(resolve => {
    let popWidth = option.width || 600; // 창의 가로 길이
    let popHeight = option.height || 430; // 창의 세로 길이
    let winHeight = document.body.clientHeight; // 현재창의 높이
    let winWidth = document.body.clientWidth; // 현재창의 너비
    let winX = window.screenLeft; // 현재창의 x좌표
    let winY = window.screenTop; // 현재창의 y좌표
    let popX = winX + (winWidth - popWidth) / 2;
    let popY = winY + (winHeight - popHeight) / 2;
    const form = document.createElement('form');
    Object.keys(option.data).forEach(key => {
      const elem = document.createElement('input');
      elem.name = key;
      elem.value = option.data[key] instanceof Object ? JSON.stringify(option.data[key]) : option.data[key];
      form.appendChild(elem);
    });
    const popup = window.open("", "popupForReport", "width=" + popWidth + "px,height=" + popHeight + "px,top=" + popY + ",left=" + popX + ",menubar=no, toolbar=no, location=no, status=no, scrollbars=1");
    form.style.display = 'none';
    form.method = 'post';
    form.action = url;
    form.target = 'popupForReport';
    document.body.appendChild(form);
    form.submit();
    setTimeout(function () {
      form.remove();
    }, 2000);
  });
};
function validateEmptyDoc() {
  if (com.util.isEmpty($p, dma_contReg.get("contMsgNo"))) {
    com.win.alert($p, "계약관리번호가 없습니다");
    return false;
  }
  return true;
}
function validateEditPartnerAuth() {
  com.sbm.execute($p, sbm_getEditPartnerAuth);
}
scwin.sbm_getEditPartnerAuth_submitdone = function (e) {
  if (dma_contPartnerAuth.get("contPartnerId") != gcm.user.partnerCd) {
    com.win.alert($p, "계약서 파트너사만 권한이 있습니다.");
    return false;
  }
  return true;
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
scwin.sbm_getContMstDtl_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    if (dma_contReg.get("contMsgNo")) {
      dma_fileSearch.set("clsfct1", dma_contReg.get("contMsgNo"));
      dma_fileSearch.set("classType", "AA");
      com.sbm.execute($p, sbm_getFileList);
    }
  }
};
scwin.grd_file_oncelldblclick = function (row, col, colId) {
  let rowObject = this.getRowJSON(row);
  if (colId == "fname") {
    if (rowObject.floc && rowObject.fname) {
      let downloadUrl = gcm.CONTEXT_PATH + "/api/file/download" + "?filePath=" + encodeURIComponent(rowObject.floc) + "&fileName=" + encodeURIComponent(rowObject.fname);

      // 새 창에서 다운로드
      window.open(downloadUrl, '_blank');
      dlt_file.setCellData(row, "checkYn", "Y");
      com.sbm.execute($p, sbm_saveFile);
    } else {
      com.win.alert($p, "파일 정보가 올바르지 않습니다.");
    }
  }
};
}}}]},{T:1,N:'w2:require',A:{as:'udc_fromToCalendar',type:'page',variableClone:'true',src:'/cm/udc/fromToCalendar.xml'}}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{id:'',class:'sub_contents flex_gvw'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'table-head'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'right'},E:[{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_onclick(\'CERT\')',style:'',id:'',type:'button',class:'btn_cm ico-auth'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'공인인증'}]}]},{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_onclick(\'CANCEL\')',style:'',id:'',type:'button',class:'btn_cm ico-end'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'계약해지'}]}]},{T:1,N:'xf:trigger',A:{'ev:onclick':'scwin.btn_onclick(\'PRINT\')',style:'',id:'',type:'button',class:'btn_cm ico-print'},E:[{T:1,N:'xf:label'}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'tbl_contReg',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'관리 번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'',class:'',ref:'data:dma_contReg.contMsgNo',readOnly:'true',mandatory:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'경동'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{style:'width:100%;',id:'',class:'',ref:'data:dma_contReg.contIdNm',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'사업자번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contBizNo',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'대표자'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contRep',readOnly:'true'}}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'계약유형'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{ref:'data:dma_contReg.contKind',submenuSize:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',disabled:'true',style:'width:100%;',allOption:'',id:'sbx_contKind',direction:'auto',mandatory:'true',chooseOption:'true',chooseOptionLabel:'없음'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'계약상태'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:select1',A:{ref:'data:dma_contReg.contSts',submenuSize:'auto',appearance:'minimal',disabledClass:'w2selectbox_disabled',disabled:'true',style:'width:100%;',allOption:'',id:'sbx_contSts',direction:'auto',mandatory:'true',chooseOption:'true',chooseOptionLabel:'없음'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'주소'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'3'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contAddress',readOnly:'true'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'협력사'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:group',A:{id:'',class:'search-inp'},E:[{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contPartnerNm',readOnly:'true'}}]}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'대표자'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contPartnerRep',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'사업자번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contPartnerBizNo',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'업종'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contPartnerBizNm',readOnly:'true'}}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'주소'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contPartnerAddr',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'우편번호'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contPartnerZip',readOnly:'true'}}]},{T:1,N:'xf:group',A:{style:'',class:'',tagname:'th'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'w2:textbox',A:{id:'',label:'전화',style:'',tagname:'span'}}]},{T:1,N:'xf:group',A:{tagname:'td',class:''},E:[{T:1,N:'w2:attributes'},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contPartnerTel',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',class:''},E:[{T:1,N:'w2:attributes'},{T:1,N:'w2:textbox',A:{id:'',label:'HP',style:'',tagname:'span'}}]},{T:1,N:'xf:group',A:{tagname:'td',class:''},E:[{T:1,N:'w2:attributes'},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contPartnerHp',readOnly:'true'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'계약담당'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contCurntPersonNm',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'전화'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contDeptTel',readOnly:'true'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'지역'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contCenterId',readOnly:'true'}}]},{T:1,N:'xf:group',A:{style:'',class:'',tagname:'td'},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'2'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{id:'',label:'계약명',style:'',tagname:'span'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'7'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contSubject',readOnly:'true'}}]}]}]}]},{T:1,N:'xf:group',A:{style:'margin-bottom:30px;',id:'',class:'table-write2'},E:[{T:1,N:'xf:group',A:{adaptive:'',adaptiveThreshold:'',tagname:'table',style:'',tabIndex:'',id:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:summary'}]},{T:1,N:'xf:group',A:{tagname:'colgroup'},E:[{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:140px;'}},{T:1,N:'xf:group',A:{tagname:'col',style:'width:240px;'}}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'작성일자'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'1'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contDay',readOnly:'true',displayFormat:'####-##-##'}}]},{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'계약기간'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'5'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:group',A:{id:'',class:'flex gap10'},E:[{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contFromDay',readOnly:'true',displayFormat:'####-##-##'}},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.contToDay',readOnly:'true',displayFormat:'####-##-##'}}]}]}]},{T:1,N:'xf:group',A:{tagname:'tr',style:''},E:[{T:1,N:'xf:group',A:{tagname:'th',style:'',class:''},E:[{T:1,N:'w2:textbox',A:{tagname:'span',style:'',id:'',label:'비고'}}]},{T:1,N:'xf:group',A:{tagname:'td',style:'',class:''},E:[{T:1,N:'w2:attributes',E:[{T:1,N:'w2:colspan',E:[{T:3,text:'7'}]},{T:1,N:'w2:rowspan',E:[{T:3,text:'1'}]}]},{T:1,N:'xf:input',A:{class:'',id:'',style:'width:100%;',ref:'data:dma_contReg.remark',readOnly:'true'}}]}]}]}]},{T:1,N:'xf:group',A:{id:'',class:'wrap-type2'},E:[{T:1,N:'xf:group',A:{style:'height:400px;',id:'',class:'tab-type2'},E:[{T:1,N:'w2:gridView',A:{adaptive:'',adaptiveThreshold:'',autoFit:'allColumn',captionTitle:'',checkReadOnlyOnCut:'',class:'',dataList:'data:dlt_file',focusMode:'row',id:'grd_file',keepDefaultColumnWidth:'true',rowStatusHeaderValue:'상태',rowStatusVisible:'false',rowStatusWidth:'',style:'height:243px;',tooltipDisplay:'true',visibleRowNum:'3','ev:oncelldblclick':'scwin.grd_file_oncelldblclick'},E:[{T:1,N:'w2:caption',A:{style:'',id:'caption1',value:'this is a grid caption.'}},{T:1,N:'w2:header',A:{style:'',id:'header1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row1'},E:[{T:1,N:'w2:column',A:{width:'100',inputType:'text',style:'',id:'column2',value:'협력사확인여부',displayMode:'label',fixColumnWidth:'true',minWidth:'100'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'column1',value:'파일명',displayMode:'label'}}]}]},{T:1,N:'w2:gBody',A:{style:'',id:'gBody1'},E:[{T:1,N:'w2:row',A:{style:'',id:'row2'},E:[{T:1,N:'w2:column',A:{blockSelect:'false',checkboxLabel:'선택',displayMode:'label',id:'checkYn',inputType:'checkbox',removeBorderStyle:'false',style:'',value:'',width:'70',valueType:'other',trueValue:'Y',escapeFormatter:'',falseValue:'N',readOnly:'true'}},{T:1,N:'w2:column',A:{width:'70',inputType:'text',style:'',id:'fname',value:'',displayMode:'label',textAlign:'left',readOnly:'true'}}]}]}]},{T:1,N:'w2:textbox',A:{class:'desc1',id:'',label:'※ 인감이 날인된 계약서를 스캐닝한 PDF 파일로 등록하시기 바랍니다. (공인인증을 통하여 체결되는 전자계약서는 제외)',style:'margin-top:5px;'}}]}]}]}]}]}]})