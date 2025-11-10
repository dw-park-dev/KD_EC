package com.kdiwin.kdpp.batch.contract.mail;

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
public class ContractMailScheduler {

    private final JobLauncher jobLauncher;
    private final Job contractMailJob;

    /**
     * 매일 새벽 6시에 계약 만료 알림 메일 발송
     * 계약 만료일 기준 15일 전 알림
     */
    @Scheduled(cron = "0 0 6 * * ?")
    public void runContractExpiryNotificationJob() {
        try {
            log.info("계약 만료 알림 메일 배치 작업 시작: {}", LocalDateTime.now());

            JobParameters jobParameters = new JobParametersBuilder()
                    .addLong("timestamp", System.currentTimeMillis())
                    .addString("jobName", "contractMailJob")
                    .addString("executionDate", LocalDateTime.now().toString())
                    .toJobParameters();

            jobLauncher.run(contractMailJob, jobParameters);

            log.info("계약 만료 알림 메일 배치 작업 완료: {}", LocalDateTime.now());

        } catch (Exception e) {
            log.error("계약 만료 알림 메일 배치 작업 실행 중 오류 발생: {}", e.getMessage(), e);
        }
    }

    /**
     * 테스트용 스케줄러 (매분 실행)
     * 운영시에는 제거하거나 주석처리 필요
     */
//    @Scheduled(cron = "0 * * * * ?")
    public void runContractExpiryNotificationJobForTest() {
        try {
            log.info("[테스트] 계약 만료 알림 메일 배치 작업 시작: {}", LocalDateTime.now());

            JobParameters jobParameters = new JobParametersBuilder()
                    .addLong("timestamp", System.currentTimeMillis())
                    .addString("jobName", "contractMailJobTest")
                    .addString("executionDate", LocalDateTime.now().toString())
                    .toJobParameters();

            jobLauncher.run(contractMailJob, jobParameters);

            log.info("[테스트] 계약 만료 알림 메일 배치 작업 완료: {}", LocalDateTime.now());

        } catch (Exception e) {
            log.error("[테스트] 계약 만료 알림 메일 배치 작업 실행 중 오류 발생: {}", e.getMessage(), e);
        }
    }
}