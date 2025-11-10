/*amd /cm/xml/processMsg.xml 2572 4521d31d8c2e550deb0cb3794f9eb0ba5b3b639369e1f7a2ce0638e4144e371a */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:type',E:[{T:3,text:'DEFAULT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'}},{T:1,N:'w2:workflowCollection'}]},{T:1,N:'style',E:[{T:3,text:'\n            .w2_proc {\n                position: absolute;\n                z-index: 9800;\n            }\n            /* 모달 배경 */\n            .w2_proc_modal {\n                position: fixed;\n                top: 0;\n                left: 0;\n                width: 100%;\n                height: 100%;\n                background-color: rgba(0, 0, 0, 0.3);\n                z-index: 9700;\n            }\n            /* 스피너 컨테이너 */\n            .spinner-wrapper {\n                position: fixed;\n                top: 50%;\n                left: 50%;\n                transform: translate(-50%, -50%);\n                z-index: 9800;\n            }\n            /* 똥글뱅이 로딩 */\n            .spinner {\n                border: 6px solid #F3F3F3;\n                border-top: 6px solid #0F2F6E;\n                border-radius: 50%;\n                width: 50px;\n                height: 50px;\n                animation: spin 1s linear infinite;\n            }\n            @keyframes spin {\n                0% { transform: rotate(0deg); }\n                100% { transform: rotate(360deg); }\n            }\n        '}]},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.onpageload = function () {
  // 페이지 로드시 로딩 표시
  $p.getComponentById("group_wrapper").setStyle("display", "block");
};
scwin.onpageunload = function () {};
scwin.btn_hide_onclick = function () {
  $p._getProcessMsgTargetFrame().hideProcessMessage();
};
scwin.btn_cancel_onclick = function () {
  var submissionList = $p._getProcessMsgTargetFrame()._processMsgQueue;
  for (var i = 0; i < submissionList.length; i++) {
    WebSquare.ModelUtil.abort(submissionList[i].org_id, submissionList[i].scope_id);
  }
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload','ev:onpageunload':'scwin.onpageunload'},E:[{T:1,N:'div',A:{class:'w2_proc_modal',id:'modal',style:'display:none;'}},{T:1,N:'xf:group',A:{class:'spinner-wrapper',id:'group_wrapper',style:'display:none;'},E:[{T:1,N:'div',A:{class:'spinner'}}]}]}]}]})