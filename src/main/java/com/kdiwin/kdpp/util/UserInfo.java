package com.kdiwin.kdpp.util;

import lombok.Data;
import org.springframework.beans.factory.annotation.Value;

import java.util.HashMap;
import java.util.Map;

@Data
public class UserInfo {
    // EMP_CD
    private String userId;

    // EMP_NM
    private String userName;

    // 시스템 관리자 여부
    private boolean isAdmin;

    // MAIN_LAYOUT_PAGE_CODE - 메인화면 layout
    private String mainLayoutCode;

    @Value("${main.setting.default.layout}")
    private String defaultMainLayoutCode;

    public void setMainLayoutCode(String mainLayoutCode) {
        if (mainLayoutCode == null || mainLayoutCode.equals("")) {
            this.mainLayoutCode = this.defaultMainLayoutCode;
        } else {
            this.mainLayoutCode = mainLayoutCode;
        }
    }

    public Boolean isLogined() {
//        String userId = this.getUserId();
//        if (userId == null || userId.equals("")) {
//            return false;
//        }
        return true;
    }

    /**
     * Map객체에 사원번호만 담아서 return한다.
     *
     * @date 2016.08.22
     * @returns <Map> EMP_CD가 담긴 map
     * @author Inswave Systems
     * @example 샘플 코드
     */
    public Map getUserInfoByBase() {
        Map<String, Object> userInfo = new HashMap<String, Object>();
        userInfo.put("EMP_CD", this.getUserId());
        return userInfo;
    }

    public boolean getIsAdmin() {
        return isAdmin;
    }
}
