package com.kdiwin.kdpp.batch.bidding.status;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.JobParameters;
import org.springframework.batch.core.JobParametersBuilder;
import org.springframework.batch.core.launch.JobLauncher;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
@Slf4j
public class BidStatusScheduler {

    private final JobLauncher jobLauncher;
    private final Job bidStatusJob;

    /**
     * 매 10분마다 입찰 상태 배치 실행
     * 입찰 마감일시가 지난 입찰건에 대해 상태를 'B'(진행중) -> 'C'(마감)로 변경
     */
    @Scheduled(cron = "0 */10 * * * ?")
    public void runBidStatusBatch() {
        try {
            log.info("입찰 상태 배치 작업 시작: {}", LocalDateTime.now());

            JobParameters jobParameters = new JobParametersBuilder()
                    .addLong("timestamp", System.currentTimeMillis())
                    .addString("jobName", "bidStatusJob")
                    .addString("executionDate", LocalDateTime.now().toString())
                    .toJobParameters();

            jobLauncher.run(bidStatusJob, jobParameters);

            log.info("입찰 상태 배치 작업 완료: {}", LocalDateTime.now());

        } catch (Exception e) {
            log.error("입찰 상태 배치 작업 실행 중 오류 발생: {}", e.getMessage(), e);
        }
    }

    /**
     * 테스트용 스케줄러 (매분 실행)
     * 운영시에는 제거하거나 주석처리 필요
     */
//    @Scheduled(cron = "0 * * * * ?")
    public void runBidStatusBatchForTest() {
        try {
            log.info("[테스트] 입찰 상태 배치 작업 시작: {}", LocalDateTime.now());

            JobParameters jobParameters = new JobParametersBuilder()
                    .addLong("timestamp", System.currentTimeMillis())
                    .addString("jobName", "bidStatusJobTest")
                    .addString("executionDate", LocalDateTime.now().toString())
                    .toJobParameters();

            jobLauncher.run(bidStatusJob, jobParameters);

            log.info("[테스트] 입찰 상태 배치 작업 완료: {}", LocalDateTime.now());

        } catch (Exception e) {
            log.error("[테스트] 입찰 상태 배치 작업 실행 중 오류 발생: {}", e.getMessage(), e);
        }
    }
}