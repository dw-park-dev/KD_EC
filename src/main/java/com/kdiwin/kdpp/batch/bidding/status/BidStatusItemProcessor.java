package com.kdiwin.kdpp.batch.bidding.status;

import com.kdiwin.kdpp.batch.bidding.status.dto.BidMaster;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemProcessor;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

@Component
@RequiredArgsConstructor
@Slf4j
public class BidStatusItemProcessor implements ItemProcessor<BidMaster, BidMaster> {

    @Override
    public BidMaster process(BidMaster item) throws Exception {
        log.debug("입찰 마감 처리 - 입찰번호: {}, 마감일: {}, 마감시간: {}",
                item.getBidMsgNo(), item.getBidToDay(), item.getBidTime());

        try {
            // 현재 날짜와 시간 조회
            LocalDate currentDate = LocalDate.now();
            LocalTime currentTime = LocalTime.now();

            String currentDay = currentDate.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
            String currentTimeStr = currentTime.format(DateTimeFormatter.ofPattern("HHmmss"));

            // 입찰 마감일과 시간 파싱
            String bidToDay = item.getBidToDay();
            String bidTime = item.getBidTime();

            // 마감 조건 확인
            boolean isExpired = false;

            // 1. 마감일이 현재 날짜보다 이전인 경우
            if (bidToDay.compareTo(currentDay) < 0) {
                isExpired = true;
            }
            // 2. 마감일이 현재 날짜와 같고, 마감시간이 현재 시간보다 이전이거나 같은 경우
            else if (bidToDay.equals(currentDay) && bidTime.compareTo(currentTimeStr) <= 0) {
                isExpired = true;
            }

            if (isExpired) {
                log.debug("입찰 마감 처리 대상 - 입찰번호: {}, 마감일시: {} {}",
                        item.getBidMsgNo(), bidToDay, bidTime);
                return item;  // 마감 처리 대상
            } else {
                log.debug("입찰 진행중 - 입찰번호: {}, 마감일시: {} {}",
                        item.getBidMsgNo(), bidToDay, bidTime);
                return null;  // 마감 처리하지 않음
            }

        } catch (Exception e) {
            log.error("입찰 마감 처리 중 오류 발생 - 입찰번호: {}, 오류: {}", item.getBidMsgNo(), e.getMessage(), e);
            return null;
        }
    }
}