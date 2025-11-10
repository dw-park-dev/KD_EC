package com.kdiwin.kdpp.system.controller;

import com.kdiwin.kdpp.config.security.TokenProvider;
import com.kdiwin.kdpp.domain.constant.Authority;
import com.kdiwin.kdpp.login.dto.User;
import com.kdiwin.kdpp.login.service.CookieUtil;
import com.kdiwin.kdpp.system.dto.CommonSystemRequest;
import com.kdiwin.kdpp.system.service.CommonSystemService;
import com.kdiwin.kdpp.system.service.ImpersonationService;
import com.kdiwin.kdpp.util.Result;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Controller;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletResponse;
import java.util.Map;

@Slf4j
@Controller
@RequiredArgsConstructor
@RequestMapping("/api/system/impersonate")
public class ImpersonateController {

    private final ImpersonationService impersonationService;
    private final CommonSystemService commonSystemService;

    /**
     * 대행처리 로그인
     */
    @PostMapping("/impersonate/{targetUserId}")
    public @ResponseBody Map<String, Object> impersonate(HttpServletResponse httpServletResponse,
                                                         @AuthenticationPrincipal User user, @PathVariable String targetUserId) {
        Result result = new Result();

        try {
            log.debug("대행처리 콘트롤러!!!");
            log.debug("targetUserId = " + targetUserId);
            log.debug("user getAuthorities = " + user.getAuthoritiesStr());
            if (user.getAuthorities().contains(new SimpleGrantedAuthority(Authority.IMPERSONATE.name()))
                    && !user.getUsername().equals(targetUserId)) {
                log.debug("대행처리 가능");

                String accessToken = impersonationService.impersonate(user, targetUserId);

                // 쿠키에 토큰 저장
                CookieUtil.addTokenCookie(httpServletResponse, accessToken);

                result.setStatus(Result.STATUS_SUCESS);
            } else {
                result.setMsg(Result.STATUS_ERROR, "대챙처리 권한이 없습니다.");
            }

        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "대챙처리 로그인 도중 오류가 발생하였습니다.");
        }
        return result.getResult();
    }

    /**
     * 대행처리 복귀
     */
    @PostMapping("/restore")
    public @ResponseBody Map<String, Object> restore(HttpServletResponse httpServletResponse, @AuthenticationPrincipal User user) {
        Result result = new Result();

        try {
            log.debug("대행처리 복귀 시작 - 현재 사용자: {}", user);

            // JWT 토큰에서 원래 사용자 정보 확인
            String originalUser = user.getImpersonatedBy();

            if (!StringUtils.isEmpty(originalUser)) {
                // 원래 사용자로 복귀
                String accessToken = impersonationService.restore(user, originalUser);

                // 쿠키에 새로운 토큰 저장
                CookieUtil.addTokenCookie(httpServletResponse, accessToken);

                result.setStatus(Result.STATUS_SUCESS);
            } else {
                result.setMsg(Result.STATUS_ERROR, "대행처리 상태가 아닙니다.");
            }

        } catch (Exception e) {
            log.error("대행처리 복귀 중 오류 발생", e);
            result.setMsg(Result.STATUS_ERROR, "대행처리 복귀 중 오류가 발생하였습니다.");
        }

        return result.getResult();
    }

    @PostMapping("/getPartnerList")
    @ResponseBody
    public Map<String, Object> getPartnerList(@RequestBody CommonSystemRequest.GetPartnerListRequest getPartnerListRequest) {
        Result result = new Result();
        try {
            result.setData("dlt_partner", commonSystemService.getPartnerList(getPartnerListRequest.getDma_search()));
            result.setStatus(Result.STATUS_SUCESS);
        } catch (Exception e) {
            e.printStackTrace();
            result.setMsg(Result.STATUS_ERROR, "대리점 리스트를 가져오는 도중 오류가 발생하였습니다.");
        }
        return result.getResult();

    }

}
