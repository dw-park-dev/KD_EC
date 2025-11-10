/*amd /cm/xml/passwordChangeForce.xml 9353 0d402235b18ae241fec15748d02b9ea512b0cef70f6e1d1a587ca6b28b4c7b3b */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:type',E:[{T:3,text:'DEFAULT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_password'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'userId',name:'아이디',dataType:'text'}},{T:1,N:'w2:key',A:{id:'phoneNo',name:'전화번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'otpCode',name:'인증번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'newPassword',name:'새 비밀번호',dataType:'text'}},{T:1,N:'w2:key',A:{id:'confirmPassword',name:'비밀번호 확인',dataType:'text'}},{T:1,N:'w2:key',A:{id:'deviceId',name:'디바이스ID',dataType:'text'}}]}]}]},{T:1,N:'w2:workflowCollection'},{T:1,N:'xf:submission',A:{id:'sbm_sendOTPForPasswordChange',ref:'dma_password',target:'',action:'/sendOTPForPasswordChange',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_sendOTPForPasswordChange_submitdone','ev:submiterror':'',abortTrigger:'',customHandler:''}},{T:1,N:'xf:submission',A:{id:'sbm_verifyOTPForPasswordChange',ref:'dma_password',target:'',action:'/verifyOTPForPasswordChange',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_verifyOTPForPasswordChange_submitdone','ev:submiterror':'',abortTrigger:'',customHandler:''}},{T:1,N:'xf:submission',A:{id:'sbm_changePassword',ref:'dma_password',target:'',action:'/changePasswordForceWithOTP',method:'post',mediatype:'application/json',encoding:'UTF-8',instance:'',replace:'',errorHandler:'',mode:'asynchronous',processMsg:'','ev:submit':'','ev:submitdone':'scwin.sbm_changePassword_submitdone','ev:submiterror':'',abortTrigger:'',customHandler:''}}]},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.onpageload = function () {
  var param = com.data.getParameter($p);
  dma_password.set("userId", param.data.username);

  // 로컬스토리지에서 deviceId 가져오기
  var kdppDeviceId = $p.local.getItem("kdppDeviceId");

  // deviceId 없으면 새로 생성하고 로컬스토리지에 저장
  if (!kdppDeviceId) {
    // UUID v4 형식과 유사한 랜덤 ID 생성
    kdppDeviceId = ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));

    // 생성된 디바이스 ID를 로컬스토리지에 저장
    $p.local.setItem("kdppDeviceId", kdppDeviceId);
  }
  dma_password.set("deviceId", kdppDeviceId);
};

// OTP 전송 버튼 클릭
scwin.btn_sendOTP_onclick = function () {
  var userId = dma_password.get("userId");
  var phoneNo = dma_password.get("phoneNo");
  if (!userId) {
    com.win.alert($p, "아이디를 입력해주세요.");
    return;
  }
  if (!phoneNo) {
    com.win.alert($p, "전화번호를 입력해주세요.");
    return;
  }
  com.sbm.execute($p, sbm_sendOTPForPasswordChange, dma_password.getJSON());
};
scwin.sbm_sendOTPForPasswordChange_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    scwin.startTimer();
    grp_otpVerify.show("");
    btn_resendOTP.show(""); // 재전송 버튼 표시
  }
};

// OTP 확인 버튼 클릭
scwin.btn_verifyOTP_onclick = function () {
  var otpCode = dma_password.get("otpCode");
  if (!otpCode) {
    com.win.alert($p, "인증번호를 입력해주세요.");
    return;
  }
  com.sbm.execute($p, sbm_verifyOTPForPasswordChange, dma_password.getJSON());
};
scwin.sbm_verifyOTPForPasswordChange_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    scwin.stopTimer();
    grp_newPassword.show("");
  }
};

// 비밀번호 변경 버튼 클릭
scwin.btn_changePassword_onclick = function () {
  var newPw = dma_password.get("newPassword");
  var confirmPw = dma_password.get("confirmPassword");
  if (!newPw) {
    com.win.alert($p, "새 비밀번호를 입력해주세요.");
    return;
  }

  // 비밀번호 유효성 검사
  if (!gcm.util.isValidPassword(newPw)) {
    com.win.alert($p, "비밀번호는 영대문자, 영소문자, 숫자, 특수문자 중 2종류 이상 조합으로 최소 10자리 또는 3종류 이상 문자조합으로 최소 8자리로 설정하시기 바랍니다.");
    return;
  }
  if (newPw !== confirmPw) {
    com.win.alert($p, "비밀번호가 일치하지 않습니다.");
    return;
  }
  com.sbm.execute($p, sbm_changePassword, dma_password.getJSON());
};
scwin.sbm_changePassword_submitdone = function (e) {
  if (com.sbm.getResultCode($p, e) == gcm.MESSAGE_CODE.STATUS_SUCCESS) {
    com.win.closePopup($p, "SUCC");
  }
};

// 타이머 관련 함수들
scwin.startTimer = function () {
  if (scwin.timerInterval) {
    clearInterval(scwin.timerInterval);
  }
  tbx_timer.show("");
  scwin.remainingTime = 180;
  scwin.updateTimerDisplay();
  scwin.timerInterval = setInterval(function () {
    scwin.remainingTime--;
    if (scwin.remainingTime <= 0) {
      clearInterval(scwin.timerInterval);
      tbx_timer.setValue("시간 만료");
    } else {
      scwin.updateTimerDisplay();
    }
  }, 1000);
};
scwin.stopTimer = function () {
  if (scwin.timerInterval) {
    clearInterval(scwin.timerInterval);
    scwin.timerInterval = null;
  }
  tbx_timer.hide();
};
scwin.updateTimerDisplay = function () {
  var minutes = Math.floor(scwin.remainingTime / 60);
  var seconds = scwin.remainingTime % 60;
  tbx_timer.setValue(minutes + ":" + (seconds < 10 ? "0" : "") + seconds);
};
scwin.btn_close_onclick = function (e) {
  com.win.closePopup($p);
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'pop_contents',id:''},E:[{T:1,N:'xf:group',A:{id:'',class:'popup-head'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'title'},E:[{T:1,N:'xf:group',A:{id:'',class:'tit'},E:[{T:1,N:'w2:textbox',A:{tagname:'strong',style:'',id:'',label:'비밀번호 변경'}}]}]},{T:1,N:'xf:group',A:{class:'',id:'',style:''},E:[{T:1,N:'xf:trigger',A:{class:'btn-popup-close',id:'btn_close',style:'',type:'button','ev:onclick':'scwin.btn_close_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'닫기'}]}]}]}]},{T:1,N:'xf:group',A:{class:'section',id:''},E:[{T:1,N:'xf:group',A:{class:'formbox',id:'',style:'display: flex; flex-direction: column; gap: 24px;'},E:[{T:1,N:'xf:group',E:[{T:1,N:'xf:group',A:{class:'row',id:''},E:[{T:1,N:'xf:input',A:{adjustMaxLength:'false',id:'ibx_userId',placeholder:'아이디를 입력하세요.',style:'width: 100%;',ref:'data:dma_password.userId',readOnly:'true'}}]},{T:1,N:'xf:group',A:{class:'row',id:''},E:[{T:1,N:'xf:input',A:{adjustMaxLength:'false',id:'ibx_phoneNo',placeholder:'휴대폰번호를 입력하세요. (-없이 입력)',style:'width: 100%; margin-top:8px;',ref:'data:dma_password.phoneNo'}}]},{T:1,N:'xf:group',A:{class:'row',id:''},E:[{T:1,N:'xf:trigger',A:{type:'button',style:'width:100%; margin: unset; margin-top:8px; height: 40px;',class:'btn_cm',id:'btn_sendOTP','ev:onclick':'scwin.btn_sendOTP_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'인증번호 전송'}]}]}]}]},{T:1,N:'xf:group',A:{class:'row',id:'grp_otpVerify',style:'display:none;'},E:[{T:1,N:'xf:group',A:{style:'display:flex; align-items:center; gap:5px;'},E:[{T:1,N:'xf:input',A:{adjustMaxLength:'false',id:'ibx_otpCode',placeholder:'전송받은 인증번호 입력',style:'flex:1;',ref:'data:dma_password.otpCode'}},{T:1,N:'w2:textbox',A:{id:'tbx_timer',label:'',style:'display:none; font-weight: 700; color: red;'}},{T:1,N:'xf:trigger',A:{style:'display:none; margin: unset; height: 40px;',id:'btn_resendOTP',type:'button',class:'btn_cm btn_resend_small','ev:onclick':'scwin.btn_sendOTP_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'재전송'}]}]}]},{T:1,N:'xf:trigger',A:{type:'button',style:'width:100%; margin: unset; margin-top:8px; height: 40px;',id:'btn_verifyOTP',class:'btn_cm','ev:onclick':'scwin.btn_verifyOTP_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'확인'}]}]}]},{T:1,N:'xf:group',A:{class:'row',id:'grp_newPassword',style:'display:none; '},E:[{T:1,N:'w2:textbox',A:{id:'',label:'비밀번호는 영대문자, 영소문자, 숫자, 특수문자 중 2종류 이상 조합으로 최소 10자리 또는 3종류 이상 문자조합으로 최소 8자리로 설정',style:'color: blue;'}},{T:1,N:'xf:secret',A:{adjustMaxLength:'false',id:'ibx_newPassword',placeholder:'새 비밀번호를 입력하세요.',style:'width: 100%;',ref:'data:dma_password.newPassword'}},{T:1,N:'xf:secret',A:{adjustMaxLength:'false',id:'ibx_confirmPassword',placeholder:'비밀번호를 다시 입력하세요.',style:'width: 100%; margin-top:8px;',ref:'data:dma_password.confirmPassword'}},{T:1,N:'xf:trigger',A:{type:'button',style:'width:100%; margin: unset; margin-top:8px; height: 40px;',id:'btn_changePassword',class:'btn_cm','ev:onclick':'scwin.btn_changePassword_onclick'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'비밀번호 변경'}]}]}]}]}]}]}]}]}]})