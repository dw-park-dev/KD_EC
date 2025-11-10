/*amd /cm/main/login.xml 7988 38e0291bdb7ef45a3d2887aebfc8af27c62ca21e7ea9e69fc54776872ea31b50 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'meta',A:{name:'viewport',content:'width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no'}},{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_loginCheck'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'username',name:'아이디',dataType:'text'}},{T:1,N:'w2:key',A:{id:'password',name:'비밀번호',dataType:'text'}}]},{T:1,N:'w2:data',A:{use:'false'},E:[{T:1,N:'password',E:[{T:4,cdata:'1234'}]},{T:1,N:'username',E:[{T:4,cdata:'NA100001A01'}]}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dataList1',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'idSaveChecked',name:'아이지저장',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_loginCheck',ref:'data:json,dma_loginCheck',target:'',action:'/login',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_Login_submitdone','ev:submiterror':'',abortTrigger:'',customHandler:''}}]},{T:1,N:'w2:layoutInfo'},{T:1,N:'w2:publicInfo',A:{method:''}},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.onpageload = function () {
  // 로컬스토리지에서 저장된 사용자 이름 가져오기
  var savedUsername = $p.local.getItem("kdppSavedUsername");

  // 저장된 사용자 이름이 있으면 초기화
  if (savedUsername) {
    dma_loginCheck.set("username", savedUsername); // 데이터맵에 값 설정
    chk_idSave.setValue("Y"); // 아이디 저장 체크박스 체크
  } else {
    chk_idSave.setValue(""); // 체크박스 해제
  }

  //input clear버튼	
  $('.login_form .form_group .form_item input').on('input active', function () {
    var $this = $(this);
    var visible = Boolean($this.val());
    $this.siblings('.btn_login_close').toggleClass('hidden', !visible);
  }).trigger('active');
  $('.btn_login_close').click(function () {
    $(this).siblings('input').val('').trigger('active').focus();
  });
  $('.btn-show').on('click', function () {
    const $input = $('.cont_pwd');
    const type = $input.attr('type') === 'password' ? 'text' : 'password';
    $input.attr('type', type);
    $(this).toggleClass('active');
  });
  var initUrl = location.href;
  if (initUrl.indexOf("#") > -1) {
    com.win.goHome($p);
  }
  ibx_empCd.focus();
};
scwin.btnUserSelect_onclick = function () {
  $(".user_box .items").toggleClass("on");
};

/**
 * 아이디 입력 후 Keyup 이벤트 발생 시 실행
 */
scwin.ibx_empCd_onkeyup = function (e) {
  if (e.keyCode == 13) {
    sct_password.focus();
  }
};

/**
 * 패스워드 입력 후 Keyup 이벤트 발생 시 실행 - 로그인 트랜잭션 발생
 */
scwin.sct_password_onkeyup = function (e) {
  if (e.keyCode == 13) {
    scwin.btn_login_onclick();
  }
};

/**
 * 로그인 버튼 클릭시 실행 - 로그인 처리 트랜잭션 발생
 */
scwin.btn_login_onclick = function () {
  if (com.data.validateGroup($p, grp_loginInfo)) {
    // 아이디 저장 체크박스가 체크되어 있으면 쿠키에 저장
    if (chk_idSave.getValue() == "Y") {
      // 로컬스토리지에 저장
      $p.local.setItem("kdppSavedUsername", dma_loginCheck.get("username"), 365);
    } else {
      // 체크 해제시 쿠키 삭제
      $p.local.removeItem("kdppSavedUsername");
    }
    com.sbm.execute($p, sbm_loginCheck, dma_loginCheck.getJSON());
  }
};

/**
 * 로그인 submitdone 스크립트 - 로그인 성공여부 판단, 성공시 메인페이지 이동, 실패시 메세지 처리
 */
scwin.sbm_Login_submitdone = function (e) {
  var resultData = e.responseJSON;
  var result = resultData.rsMsg;
  try {
    if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
      // 메인화면으로 이동
      com.win.goHome($p);
    } else {
      if (com.util.isEmpty($p, resultData.errorItem) === false) {
        com.win.alert($p, result.message, function () {
          if (resultData.errorItem == "ID") {
            ibx_empCd.focus();
          } else if (resultData.errorItem == "PASSWORD") {
            dma_loginCheck.set("PASSWORD", "");
            sct_password.focus();
          }
        });
      }
    }
  } catch (ex) {
    com.win.alert($p, "서버 통신 도중 오류가 발생하였습니다. 잠시후 다시 시도해주시기 바랍니다.");
  }
};
scwin.btn_logo_onclick = function () {
  com.win.goHome($p);
};

/**
 * 패스워드 찾기(변경)
 */
scwin.btn_passwordChange_onclick = function (row, col) {
  if (!dma_loginCheck.get("username")) {
    com.win.alert($p, "아이디를 입력해주세요.");
    return;
  }
  var data = {
    data: dma_loginCheck.getJSON(),
    callbackFn: "scwin.callbackPasswordChange"
  };
  var options = {
    id: "PasswordFindChangePopup",
    popupName: "패스워드 찾기(변경)",
    width: 450,
    height: 550
  };
  com.win.openPopup($p, "/cm/xml/passwordFindChange.xml", options, data);
};
scwin.callbackPasswordChange = function (obj) {
  com.win.alert($p, "비밀번호가 성공적으로 변경되었습니다.");
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'login_wrap type2'},E:[{T:1,N:'xf:group',A:{class:'login_container',id:''},E:[{T:1,N:'xf:group',A:{id:'',style:'',class:'img-box'}},{T:1,N:'xf:group',A:{class:'login_contents',id:'grp_loginInfo',style:''},E:[{T:1,N:'xf:group',A:{id:'',tagname:'h1'},E:[{T:1,N:'xf:image',A:{alt:'',id:'',src:'../../cm/images/common/logo_cont_blue.png',style:'height:45px'}}]},{T:1,N:'xf:group',A:{id:'',tagname:'ul'},E:[{T:1,N:'xf:group',A:{id:'',tagname:'li'},E:[{T:1,N:'xf:input',A:{useVerticalAlign:'',displayFormatter:'',customModelUnformatter:'',autocomplete:'off',dataType:'text',useMonthYearFormat:'',type:'',disabled:'',style:'',id:'ibx_empCd',customModelFormatter:'',class:'cont_user',ref:'data:dma_loginCheck.username','ev:onkeyup':'scwin.ibx_empCd_onkeyup',displayFormat:'',nextTabID:'sct_password',ignoreChar:'',validator:'',mandatory:'true',placeholder:'아이디를 입력해 주세요',enterBlur:'false'}}]},{T:1,N:'xf:group',A:{id:'',tagname:'li'},E:[{T:1,N:'xf:secret',A:{ref:'data:dma_loginCheck.password',nextTabID:'btn_login',style:'',id:'sct_password',class:'cont_pwd',refSync:'true','ev:onkeyup':'scwin.sct_password_onkeyup',mandatory:'true',placeholder:'비밀번호를 입력해 주세요'}},{T:1,N:'w2:button',A:{style:'',id:'',label:'숨기기',class:'btn-show'}}]},{T:1,N:'xf:group',A:{id:'',style:'',tagname:'li'},E:[{T:1,N:'xf:trigger',A:{class:'btn_login',id:'btn_login',style:'',type:'button','ev:onclick':'scwin.btn_login_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'로그인'}]}]}]},{T:1,N:'xf:group',A:{class:'last',id:'',style:'',tagname:'li'},E:[{T:1,N:'xf:group',A:{id:''},E:[{T:1,N:'xf:select',A:{appearance:'full',cols:'',id:'chk_idSave',ref:'',renderType:'checkboxgroup',rows:'',selectedindex:'-1',style:''},E:[{T:1,N:'xf:choices',E:[{T:1,N:'xf:item',E:[{T:1,N:'xf:label',E:[{T:4,cdata:'아이디 저장'}]},{T:1,N:'xf:value',E:[{T:4,cdata:'Y'}]}]}]}]}]},{T:1,N:'xf:group',A:{id:'',style:''},E:[{T:1,N:'w2:anchor',A:{id:'btn_passwordChange',outerDiv:'false',style:'','ev:onclick':'scwin.btn_passwordChange_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'비밀번호찾기(변경)'}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{id:'',class:'login-tip'},E:[{T:1,N:'w2:textbox',A:{id:'',label:'접속 오류 발생 시 해당 지사 담당자에게 문의하시기 바랍니다.',style:'',class:'tip1'}}]}]}]}]}]})