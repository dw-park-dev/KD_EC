/*amd /cm/xml/header.xml 13427 066e055717b7dc5cd397c80d58bd2339ae38717f5c3e062f64d4dcb95cf33811 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'}},{T:1,N:'w2:workflowCollection'}]},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.onpageload = function () {};

/** 
 * 좌측 메뉴를 생성한다.
 */
scwin.setGenerator = function () {
  gen_firstGenerator.removeAll();
  var tmpDataArr = $p.parent().wfm_side.getWindow().dlt_menu.getAllJSON();
  var tmpParentIdx = 0;
  var thirdIndex = 0;

  //첫번째 메뉴 세팅
  for (var i = 0; i < tmpDataArr.length; i++) {
    var headerData_obj = tmpDataArr[i];
    var menuDepth = headerData_obj.MENU_LEVEL;
    var parentKey = headerData_obj.PARENT_MENU_CD; // m1, m2, m3
    var tmpIdx = 0,
      tmpIdx2 = 0;
    if (menuDepth == "1") {
      tmpParentIdx = gen_firstGenerator.insertChild();
      var firstMenuLabel = gen_firstGenerator.getChild(tmpParentIdx, "btn_menu1_Label");
      firstMenuLabel.setValue(headerData_obj.MENU_NM);
      firstMenuLabel.setUserData("ins_webPath", headerData_obj.SRC_PATH);
      firstMenuLabel.setUserData("ins_key", headerData_obj.PARENT_MENU_CD);
      firstMenuLabel.setUserData("ins_label", headerData_obj.MENU_NM);
      firstMenuLabel.setUserData("ins_code", headerData_obj.MENU_CD);
    } else if (menuDepth == "2") {
      var secondGene = gen_firstGenerator.getChild(tmpParentIdx, "gen_SecondGenerator");
      tmpIdx = secondGene.insertChild();
      var secondMenuLabel = secondGene.getChild(tmpIdx, "btn_menu2_Label");
      secondMenuLabel.setValue(headerData_obj.MENU_NM);
      // thirdIndex = tmpIdx;
      secondMenuLabel.setValue(headerData_obj.MENU_NM);
      secondMenuLabel.setUserData("ins_webPath", headerData_obj.SRC_PATH);
      secondMenuLabel.setUserData("ins_key", headerData_obj.PARENT_MENU_CD);
      secondMenuLabel.setUserData("ins_label", headerData_obj.MENU_NM);
      secondMenuLabel.setUserData("ins_code", headerData_obj.MENU_CD);
    }
    // else if (menuDepth == "3") {
    // 	var thirdGene = secondGene.getChild(thirdIndex, "gen_thirdGenerator");
    // 	tmpIdx2 = thirdGene.insertChild();
    // 	var thirdMenuLabel = thirdGene.getChild(tmpIdx2, "btn_menu3_Label");
    // 	thirdMenuLabel.setValue(headerData_obj.MENU_NM);
    // 	thirdMenuLabel.setUserData("ins_webPath", headerData_obj.SRC_PATH);
    // 	thirdMenuLabel.setUserData("ins_key", headerData_obj.PARENT_MENU_CD);
    // 	thirdMenuLabel.setUserData("ins_label", headerData_obj.MENU_NM);
    // 	thirdMenuLabel.setUserData("ins_code", headerData_obj.MENU_CD);
    // }
  }

  /**
   * 전체메뉴 제너레이트
   */
  generator1.removeAll();
  var tmpDataArr2 = $p.parent().wfm_side.getWindow().dlt_menu.getAllJSON();
  var tmpParentIdx2 = 0;
  var thirdIndex2 = 0;

  //첫번째 메뉴 세팅
  for (var i = 0; i < tmpDataArr2.length; i++) {
    var headerData_obj = tmpDataArr2[i];
    var menuDepth = headerData_obj.MENU_LEVEL;
    var parentKey = headerData_obj.PARENT_MENU_CD; // m1, m2, m3
    var tmpIdx = 0,
      tmpIdx2 = 0;
    if (menuDepth == "1") {
      tmpParentIdx2 = generator1.insertChild();
      var firstMenuLabel = generator1.getChild(tmpParentIdx2, "anchor1");
      firstMenuLabel.setValue(headerData_obj.MENU_NM);
      firstMenuLabel.setUserData("ins_webPath", headerData_obj.SRC_PATH);
      firstMenuLabel.setUserData("ins_key", headerData_obj.PARENT_MENU_CD);
      firstMenuLabel.setUserData("ins_label", headerData_obj.MENU_NM);
      firstMenuLabel.setUserData("ins_code", headerData_obj.MENU_CD);
    } else if (menuDepth == "2") {
      var secondGene = generator1.getChild(tmpParentIdx2, "generator2");
      tmpIdx = secondGene.insertChild();
      var secondMenuLabel = secondGene.getChild(tmpIdx, "anchor2");
      secondMenuLabel.setValue(headerData_obj.MENU_NM);
      // thirdIndex2 = tmpIdx;
      secondMenuLabel.setValue(headerData_obj.MENU_NM);
      secondMenuLabel.setUserData("ins_webPath", headerData_obj.SRC_PATH);
      secondMenuLabel.setUserData("ins_key", headerData_obj.PARENT_MENU_CD);
      secondMenuLabel.setUserData("ins_label", headerData_obj.MENU_NM);
      secondMenuLabel.setUserData("ins_code", headerData_obj.MENU_CD);
    }
    // else if (menuDepth == "3") {
    // 	var thirdGene = secondGene.getChild(thirdIndex2, "gen_thirdGenerator");
    // 	tmpIdx2 = thirdGene.insertChild();
    // 	var thirdMenuLabel = thirdGene.getChild(tmpIdx2, "btn_menu3_Label");
    // 	thirdMenuLabel.setValue(headerData_obj.MENU_NM);
    // 	thirdMenuLabel.setUserData("ins_webPath", headerData_obj.SRC_PATH);
    // 	thirdMenuLabel.setUserData("ins_key", headerData_obj.PARENT_MENU_CD);
    // 	thirdMenuLabel.setUserData("ins_label", headerData_obj.MENU_NM);
    // 	thirdMenuLabel.setUserData("ins_code", headerData_obj.MENU_CD);
    // }
  }

  // var firstMenuCount = gen_firstGenerator.getChildrenCount();
  // for (var i = 0; i < firstMenuCount; i++) {
  // 	var secondGene = gen_firstGenerator.getChild(i, "gen_SecondGenerator");
  // 	if (secondGene.getChildrenCount() === 0) {
  // 		secondGene.remove();
  // 	}
  // }
};

/** 
 * 생성된 메뉴의 css 적용한다.
 */
scwin.setMenuCss = function () {
  // GNB MENU
  $(function () {
    $(".gnb_menu a").click(function () {
      if (!$(this).parent().parent().hasClass("on")) {
        $(this).parent().parent().addClass("on").siblings().removeClass("on");
      }
    });
    $(".dep2 li a").click(function () {
      var pTop = $(this).parent().position().top;
      $(this).siblings().css("top", pTop + "px");
      $(this).parent().parent().children().removeClass("on");
      $(this).parent().addClass("on");
      $(this).children().addClass("on");
    });
    $(".dep2").mouseleave(function () {
      $(this).parent().removeClass("on");
      $(this).children().removeClass("on");
    });
    $(".items").mouseleave(function () {
      $(this).removeClass("on");
    });
    $(".btn-menu").click(function () {
      $('body').toggleClass('menu-on');
      $(".gnb-wrap").stop().fadeToggle(500);
    });
    $(".gnb-wrap .gnb-box").mouseleave(function () {
      $(".gnb-wrap").stop().fadeOut(500);
      $('body').removeClass('menu-on');
    });
  });
};

/**
 * header에 속한 메뉴 클릭 이벤트 1depth
 */
scwin.btn_menu1_Label_onclick = function () {
  var urlPath = this.getUserData("ins_webPath");
  if (urlPath != "") {
    var label = this.getUserData("ins_label");
    var pageCode = this.getUserData("ins_code");
    $p.main().wfm_side.getWindow().scwin.setMenuRelation(label, urlPath, pageCode);
    $p.parent().grp_wrap.setStyle('overflow', 'visible');
  }
};
scwin.btn_menu2_Label_onclick = function () {
  var urlPath = this.getUserData("ins_webPath");
  if (urlPath && urlPath != "") {
    var label = this.getUserData("ins_label");
    var pageCode = this.getUserData("ins_code");
    $p.main().wfm_side.getWindow().scwin.setMenuRelation(label, urlPath, pageCode);
    $(".dep2").removeClass('on');
    $(".gnb_menu").removeClass('show');
    $(".gnb_menu li").removeClass('on');
  }
  $(".gnb-wrap").stop().fadeOut(500);
  $('body').removeClass('menu-on');
};
scwin.btn_menu3_Label_onclick = function () {
  var urlPath = this.getUserData("ins_webPath");
  if (urlPath && urlPath != "") {
    var label = this.getUserData("ins_label");
    var pageCode = this.getUserData("ins_code");
    $p.main().wfm_side.getWindow().scwin.setMenuRelation(label, urlPath, pageCode);
    $(".dep2 li").removeClass('on');
    $(".gnb_menu li").removeClass('on');
  }
};

/** 
 * 환경설정 관리 팝업창을 오픈한다.
 */
scwin.btn_setting_onclick = function () {
  var data = {
    "data": "",
    callbackFn: "scwin.callbackSetting"
  };
  var options = {
    "id": "mainSettingPop",
    "width": "500px",
    "height": "200px",
    frameModal: "top",
    "popupName": "환경설정 관리",
    "modal": true
  };
  com.win.openPopup($p, "/cm/xml/settingPop.xml", options, data);
};
scwin.callbackSetting = function (res) {
  if (res.clickValue === true) {
    com.win.confirm($p, "정상 처리되었습니다. 화면을 갱신하시겠습니까?", "scwin.execUpdateMainSettingConfirmCallback");
  }
};
scwin.execUpdateMainSettingConfirmCallback = function (res) {
  if (res.clickValue === true) {
    gcm.win.removeEventOnBeforeUnload();
    com.win.goHome($p);
  }
};
scwin.btn_toggle_onclick = function () {
  scwin.toggleMenu();
};
scwin.toggleMenu = function () {
  $(".dim").toggleClass("hide");
};
scwin.btn_logout_onclick = function (e) {
  if (confirm(com.data.getMessage($p, "MSG_CM_10001"))) {
    com.win.logout($p);
  }
};

/**
 * 로그인된 사용자의 비밀번호를 변경한다.
 */
scwin.btn_changePassword_onclick = function (e) {
  var data = {
    "memberId": $p.parent().wfm_side.getWindow().dma_defInfo.get("MEMBER_ID")
  };
  var options = {
    "id": "settingPassword",
    "width": "500px",
    "height": "280px",
    "popupName": "비밀번호변경",
    frameModal: "top",
    "modal": true
  };
  com.win.openPopup($p, "/cm/xml/settingPassword.xml", options, data);
};
scwin.btn_logo_onclick = function () {};
scwin.btn_logo_onclick = function () {
  var option = {
    isHistory: true
  };
  com.win.openMenu($p, "메인", "/cm/xml/mainContract.xml", "MAIN", null, option);
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{id:'',class:'top'},E:[{T:1,N:'xf:group',A:{id:'',class:'right'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'welcome'},E:[{T:1,N:'w2:textbox',A:{id:'',label:'',style:'',tagname:'span'}},{T:1,N:'w2:textbox',A:{id:'txt_empNm',label:'이경동',style:'',tagname:'strong'}},{T:1,N:'w2:textbox',A:{id:'',label:'님',style:'',tagname:'span'}}]},{T:1,N:'xf:group',A:{id:'',class:'menus'}},{T:1,N:'w2:anchor',A:{class:'btn-logout','ev:onclick':'scwin.btn_logout_onclick',id:'btn_anchor2',outerDiv:'false',style:''},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'로그아웃'}]}]}]}]},{T:1,N:'xf:group',A:{id:'',class:'head'},E:[{T:1,N:'xf:group',A:{id:'',class:'left'},E:[{T:1,N:'w2:anchor',A:{outerDiv:'false',name:'',style:'',id:'btn_toggle_menu',class:'btn_toggle_menu'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'slide'}]}]},{T:1,N:'xf:image',A:{alt:'',id:'',src:'../../cm/images/common/logo_cont_white.png',style:';cursor:pointer;height:25px;','ev:onclick':'scwin.btn_logo_onclick'}}]},{T:1,N:'xf:group',A:{id:'',class:'gnb-menu-box'},E:[{T:1,N:'w2:generator',A:{tagname:'ul',style:'',id:'gen_firstGenerator',class:'gnb_menu'},E:[{T:1,N:'xf:group',A:{tagname:'li',style:'',id:''},E:[{T:1,N:'xf:group',A:{tagname:'h2',id:''},E:[{T:1,N:'w2:anchor',A:{outerDiv:'false','ev:onclick':'scwin.btn_menu1_Label_onclick',style:'',id:'btn_menu1_Label'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'1depth 메뉴'}]}]}]},{T:1,N:'w2:generator',A:{tagname:'ul',style:'',id:'gen_SecondGenerator',class:'dep2'},E:[{T:1,N:'xf:group',A:{tagname:'li',style:'',id:''},E:[{T:1,N:'w2:anchor',A:{outerDiv:'false','ev:onclick':'scwin.btn_menu2_Label_onclick',style:'',id:'btn_menu2_Label'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'2depth 메뉴'}]}]},{T:1,N:'w2:generator',A:{tagname:'ul',style:'display:none;',id:'gen_thirdGenerator',class:'dep3'},E:[{T:1,N:'xf:group',A:{tagname:'li',style:'',id:''},E:[{T:1,N:'w2:anchor',A:{outerDiv:'false','ev:onclick':'scwin.btn_menu3_Label_onclick',style:'',id:'btn_menu3_Label'},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'3depth 메뉴'}]}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{id:'group1',class:'btn-menu','ev:onclick':'scwin.group1_onclick'},E:[{T:1,N:'xf:group',A:{style:'',id:''}},{T:1,N:'xf:group',A:{id:'',style:''}},{T:1,N:'xf:group',A:{id:'',style:''}}]}]},{T:1,N:'xf:group',A:{id:'',class:'search-box'}}]},{T:1,N:'xf:group',A:{id:'',class:'gnb-wrap'},E:[{T:1,N:'xf:group',A:{id:'',class:'gnb-box'},E:[{T:1,N:'xf:group',A:{style:'',id:'',class:'gnb-search'},E:[{T:1,N:'xf:input',A:{id:'',style:'',class:'srch-inp',placeholder:'검색어를 입력해주세요'}},{T:1,N:'xf:group',A:{id:'',class:'btn-srch-div'},E:[{T:1,N:'xf:trigger',A:{style:'',id:'',type:'button',class:'btn-srch'},E:[{T:1,N:'xf:label'}]}]}]},{T:1,N:'xf:group',A:{class:'gnb',id:'',style:''},E:[{T:1,N:'w2:generator',A:{class:'menu',id:'generator1',style:'',tagname:'ul'},E:[{T:1,N:'xf:group',A:{id:'',style:'',tagname:'li'},E:[{T:1,N:'xf:group',A:{id:'',tagname:'h2'},E:[{T:1,N:'w2:anchor',A:{'ev:onclick':'scwin.btn_menu1_Label_onclick',id:'anchor1',outerDiv:'false',style:''},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'1depth 메뉴'}]}]}]},{T:1,N:'w2:generator',A:{class:'depth2',id:'generator2',style:'',tagname:'ul'},E:[{T:1,N:'xf:group',A:{id:'',style:'',tagname:'li'},E:[{T:1,N:'w2:anchor',A:{'ev:onclick':'scwin.btn_menu2_Label_onclick',id:'anchor2',outerDiv:'false',style:''},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'2depth 메뉴'}]}]},{T:1,N:'w2:generator',A:{class:'dep3',id:'generator3',style:'display:none;',tagname:'ul'},E:[{T:1,N:'xf:group',A:{id:'',style:'',tagname:'li'},E:[{T:1,N:'w2:anchor',A:{'ev:onclick':'scwin.btn_menu3_Label_onclick',id:'anchor3',outerDiv:'false',style:''},E:[{T:1,N:'xf:label',E:[{T:4,cdata:'3depth 메뉴'}]}]}]}]}]}]}]}]}]}]},{T:1,N:'xf:group',A:{class:'bg-gnb',id:'',style:''}}]}]}]}]})