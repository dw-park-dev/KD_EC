window.sub = {};

/**
 * 게시판 그룹화된 메뉴 화면 로딩
 */

sub.loadSubMenuTab = function ($p, loadSubMenuTabOption) {
  var menuCode = com.data.getParameter($p).menuInfo.menuCode;

  // 그룹화된 하위 게시판 조회  
  var subMenuTabOption = {
    id: "sbm_boardBtn",
    action: "/api/system/menu/getSubMenu",
    submitDoneHandler: function (e) {
      var subMenuArr = e.responseJSON.dlt_subMenu;
      for (var i = 0; i < subMenuArr.length; i++) {
        var subMenuObj = subMenuArr[i];
        var subMenuNm = subMenuObj.subMenuNm;
        var subMenuCd = subMenuObj.subMenuCd;
        var subMenuUrl = subMenuObj.subMenuUrl;
        var tabObj = {
          closable: false,
          //탭 닫기 기능 제공
          openAction: "new",
          // exist 는 기존 탭을 갱신, new 는 항상 새로, select는 동일 id 가 존재하면 선택, last: 기존 tab을 마지막 tab으로 이동후 선택
          label: subMenuNm
        };
        var contObj = {
          frameMode: "wframePreload",
          scope: true,
          src: subMenuUrl,
          alwaysDraw: false,
          title: subMenuNm,
          dataObject: {
            type: "json",
            name: "paramData",
            data: {
              subMenuCd: subMenuCd,
              subMenuNm: subMenuNm,
              menuCode: subMenuCd,
              menuNm: subMenuNm
            }
          }
        };

        // Tab 추가
        loadSubMenuTabOption.subMenuTabCntl.addTab(subMenuCd, tabObj, contObj);
      }
    },
    isProcessMsg: false
  };
  com.sbm.executeDynamic($p, subMenuTabOption, {
    "dma_getSubMenu": {
      "menuCd": menuCode,
      "memberId": gcm.user.memberId
    }
  });
};