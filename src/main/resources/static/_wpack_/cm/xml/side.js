/*amd /cm/xml/side.xml 9621 470357c386e5ef6f547598103cdfebff85c749e5f355682318d3063d1e09c7f6 */
define({declaration:{A:{version:'1.0',encoding:'UTF-8'}},E:[{T:1,N:'html',A:{xmlns:'http://www.w3.org/1999/xhtml','xmlns:ev':'http://www.w3.org/2001/xml-events','xmlns:w2':'http://www.inswave.com/websquare','xmlns:xf':'http://www.w3.org/2002/xforms'},E:[{T:1,N:'head',E:[{T:1,N:'w2:type',E:[{T:3,text:'COMPONENT'}]},{T:1,N:'w2:buildDate'},{T:1,N:'xf:model',E:[{T:1,N:'w2:dataCollection',A:{baseNode:'map'},E:[{T:1,N:'w2:dataList',A:{id:'dlt_menu',baseNode:'list',saveRemovedData:'true',repeatNode:'map','ev:ondataload':'scwin.dlt_menu_ondataload'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'MENU_CD',name:'메뉴코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'MENU_NM',name:'메뉴명',dataType:'text'}},{T:1,N:'w2:column',A:{id:'IS_USE',name:'사용유무',dataType:'text'}},{T:1,N:'w2:column',A:{id:'SRC_PATH',name:'메뉴경로',dataType:'text'}},{T:1,N:'w2:column',A:{id:'PARENT_MENU_CD',name:'부모메뉴코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'MENU_LEVEL',name:'메뉴레벨',dataType:'text'}},{T:1,N:'w2:column',A:{id:'SORT_ORDER',name:'정렬순서',dataType:'text'}},{T:1,N:'w2:column',A:{id:'PROGRAM_CD',name:'프로그램코드',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_result'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'STATUS',name:'name1',dataType:'text'}},{T:1,N:'w2:key',A:{id:'ICNT',name:'name2',dataType:'text'}},{T:1,N:'w2:key',A:{id:'UCNT',name:'name3',dataType:'text'}},{T:1,N:'w2:key',A:{id:'DCNT',name:'name4',dataType:'text'}},{T:1,N:'w2:key',A:{id:'TYPE',name:'name5',dataType:'text'}}]}]},{T:1,N:'w2:dataMap',A:{baseNode:'map',id:'dma_defInfo'},E:[{T:1,N:'w2:keyInfo',E:[{T:1,N:'w2:key',A:{id:'MEMBER_ID',name:'사번',dataType:'text'}},{T:1,N:'w2:key',A:{id:'MEMBER_NM',name:'대리점명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'PARTNER_CD',name:'대리점코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'PARTNER_NM',name:'대리점명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'DEPT_CD',name:'부서코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'DEPT_NM',name:'부서명',dataType:'text'}},{T:1,N:'w2:key',A:{id:'COMPANY_ID',name:'회사코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'COMPANY_NM',name:'회사코드',dataType:'text'}},{T:1,N:'w2:key',A:{id:'KD_EMP_YN',name:'내부직원여부',dataType:'text'}},{T:1,N:'w2:key',A:{id:'IS_ADMIN',name:'관리자여부',dataType:'text'}},{T:1,N:'w2:key',A:{id:'LOGIN_TYPE',name:'로그인타입',dataType:'text'}},{T:1,N:'w2:key',A:{id:'AUTHORITIES',name:'권한',dataType:'text'}}]}]},{T:1,N:'w2:dataList',A:{baseNode:'list',repeatNode:'map',id:'dlt_programAuthority',saveRemovedData:'true'},E:[{T:1,N:'w2:columnInfo',E:[{T:1,N:'w2:column',A:{id:'PROGRAM_CD',name:'프로그램코드',dataType:'text'}},{T:1,N:'w2:column',A:{id:'AUTH_SELECT_YN',name:'조회권한여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'AUTH_SAVE_YN',name:'저장권한여부',dataType:'text'}},{T:1,N:'w2:column',A:{id:'AUTH_EXCEL_YN',name:'엑셀권한여부',dataType:'text'}}]}]}]}]},{T:1,N:'script',A:{type:'text/javascript',lazy:'false'},E:[{T:4,cdata:function(scopeObj){with(scopeObj){scwin.onpageload = function () {};
scwin.getInitData = function () {
  var searchCodeGrpOption = {
    id: "sbm_InitCont",
    action: "/api/main/init",
    target: 'data:json, ["dlt_menu", "dma_defInfo", "dlt_programAuthority"]',
    method: "post",
    mediatype: "application/json",
    mode: "asynchronous",
    isProcessMsg: false,
    submitDoneHandler: scwin.initDataCallback
  };
  com.sbm.executeDynamic($p, searchCodeGrpOption);
};
scwin.initDataCallback = function () {
  const userFields = ['MEMBER_ID',
  // 사용자 ID
  'MEMBER_NM',
  // 사용자 이름
  'PARTNER_CD',
  // 협력사 코드
  'PARTNER_NM',
  // 협력사명
  'DEPT_CD',
  // 부서코드
  'DEPT_NM',
  // 부서명
  'COMPANY_ID',
  // 회사코드
  'COMPANY_NM',
  // 회사명
  'KD_EMP_YN',
  // 경동직원여부
  'LOGIN_TYPE',
  // 로그인타입 ("SD", "MM", "ZZ")
  'AUTHORITIES' // 권한
  ];
  try {
    userFields.forEach(field => {
      const value = dma_defInfo.get(field);
      if (value === undefined) {
        console.warn(`[initDataCallback] ${field} 값이 없습니다`);
      }
      const camelField = field.toLowerCase().replace(/_([a-z])/g, g => g[1].toUpperCase());
      // null, undefined, "null" 문자열을 빈 문자열로 변환
      if (value == null || value == undefined || value == "null") {
        gcm.user[camelField] = "";
      } else {
        gcm.user[camelField] = value;
      }
    });
  } catch (error) {
    console.error('[initDataCallback] 사용자 정보 설정 중 오류 발생:', error);
  }
  if (gcm.user.kdEmpYn === 'Y') {
    $p.parent().wfm_header.getWindow().txt_empNm.setValue(gcm.user.memberNm);
  } else {
    $p.parent().wfm_header.getWindow().txt_empNm.setValue(gcm.user.partnerNm);
  }
  trv_menu.expandNode(0, true);
  gcm.menuComp = dlt_menu; //전체 공통 영역에 메뉴리스트 데이터 변수 설정
  var option = {
    isHistory: true,
    closable: false
  };
  var layout = $p.main().scwin.getLayoutId();
  if (layout == "S") {
    var menuCd = $w.getParameter("menuCd");
    if (com.util.isEmpty($p, menuCd)) {
      com.win.openMenu($p, "메인", "/cm/xml/main.xml", "MAIN", null, option);
    } else {
      trv_menu.findNodeByValue(menuCd, true);
      var menuInfo = dlt_menu.getMatchedJSON("MENU_CD", menuCd);
      if (menuInfo.length > 0 && !com.util.isEmpty($p, menuInfo[0].SRC_PATH)) {
        var option = {
          isHistory: true
        };
        return com.win.openMenu($p, menuInfo[0].MENU_NM, menuInfo[0].SRC_PATH, menuInfo[0].MENU_CD, null, option);
      }
    }
  } else {
    var promise = com.win.openMenu($p, "메인", "/cm/xml/main.xml", "MAIN", null, option);
    promise = promise.then(function (tabIndex) {
      var menuCd = $w.getParameter("menuCd");
      if (com.util.isEmpty($p, menuCd) === false) {
        trv_menu.findNodeByValue(menuCd, true);
        var menuInfo = dlt_menu.getMatchedJSON("MENU_CD", menuCd);
        if (menuInfo.length > 0 && !com.util.isEmpty($p, menuInfo[0].SRC_PATH)) {
          var option = {
            isHistory: true
          };
          return com.win.openMenu($p, menuInfo[0].MENU_NM, menuInfo[0].SRC_PATH, menuInfo[0].MENU_CD, null, option);
        }
      }
    });
  }
};

// 메뉴 클릭 이벤트 발생 시
scwin.trv_menu_onclick = function () {
  // treeview 클릭 시 신규 탭 추가
  if (trv_menu.isLeaf()) {
    // 트리뷰에 자식노드가 없으면 실행
    var tLabel = trv_menu.getSelectedLabel(); // 선택된 노드 label값을 가져와서 변수에 담는다.
    var tCode = trv_menu.getSelectedValue(); // 선택된 노드 value값을 가져와서 변수에 담는다.
    var selectedMenu = dlt_menu.getMatchedJSON("MENU_CD", trv_menu.getSelectedValue());
    if (selectedMenu.length > 0) {
      var tURL = selectedMenu[0].SRC_PATH;
      scwin.setMenuRelation(tLabel, tURL, tCode, "Tree");
    }
  }
};

/**
 * 메뉴를 open할 때 관련된 기능들을 경우에 따라 처리해준다.
 * @lastUpdate 2016.08.28
 * @param <String> menuNm 메뉴 명
 * @param <String> menuUrl 메뉴 URL
 * @param <String> menuCode 메뉴 코드
 * @param <String> skipType Tree Node 선택 여부 ("Tree" || null) 
 * @author InswaveSystems
 * @since 2016.08.28
 * @example
 * scwin.setMenuRelation("인사조회", "/tmp/tmp01.xml", "010001");
 * scwin.setMenuRelation("인사조회", "/tmp/tmp01.xml", "010001", "Tree");
 */
scwin.setMenuRelation = function (menuNm, menuUrl, menuCode, skipType) {
  var menuList = dlt_menu.getMatchedJSON("MENU_CD", menuCode, true);
  if (menuList && menuList.length > 0) {
    var option = {
      isHistory: true,
      closable: true
    };
    if (com.win.openMenu($p, menuNm, menuUrl, menuCode, null, option)) {
      // 
    }
    if ($p.main().scwin.isMobileSize() == true) {
      $p.main().wfm_header.getWindow().scwin.toggleMenu();
    }

    //treeview에서 클릭한 경우는 find를 하지 않는다.
    if (!skipType || skipType !== "Tree") {
      trv_menu.findNodeByValue(menuCode, true);
    }
    var deviceWidth = com.num.parseFloat($p, $("body").css("width"));
    if (deviceWidth < 1280) {
      $(".wrap").removeClass("show_menu");
      $(".btn_toggle_menu").removeClass("on");
    }
  }
};
scwin.getMenuNavigation = function (menuCode, rsStr) {
  var naviStr;
  if (rsStr) {
    naviStr = rsStr;
  } else {
    naviStr = "";
  }
  var menuJSON = dlt_menu.getMatchedJSON("MENU_CD", menuCode, true)[0];
  naviStr += menuJSON.MENU_NM + "%|%" + menuCode + "%|%";
  if (menuJSON) {
    if (menuJSON.PARENT_MENU_CD != "000000000") {
      return this.getMenuNavigation(menuJSON.PARENT_MENU_CD, naviStr);
    }
  }
  return naviStr;
};
scwin.dispFm_UserName = function (val) {
  if (val) {
    val += "님";
  }
  return val;
};
scwin.dlt_menu_ondataload = function () {
  $p.main().scwin.setHeaderMenu();
};
}}}]}]},{T:1,N:'body',A:{'ev:onpageload':'scwin.onpageload'},E:[{T:1,N:'xf:group',A:{class:'grp_tab',id:'',style:''},E:[{T:1,N:'xf:group',A:{id:'swh_lnbbox',class:'tab_conbox'},E:[{T:1,N:'xf:group',A:{style:'',id:'gr_tab_menu',class:'tab_con scrollbar'},E:[{T:1,N:'w2:treeview',A:{showTreeDepth:'0',tooltipGroupClass:'false',dataType:'listed',labelclass:'',toggleEvent:'onclick','ev:onclick':'scwin.trv_menu_onclick',lineShow:'false',style:'',id:'trv_menu',class:'tw_menu',renderType:'virtual'},E:[{T:1,N:'w2:itemset',A:{nodeset:'data:dlt_menu'},E:[{T:1,N:'w2:label',A:{ref:'MENU_NM'}},{T:1,N:'w2:value',A:{ref:'MENU_CD'}},{T:1,N:'w2:depth',A:{ref:'MENU_LEVEL'}}]}]}]}]}]}]}]}]})