package com.kdiwin.kdpp.batch.contract.status;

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
public class ContractStatusScheduler {

    private final JobLauncher jobLauncher;
    private final Job contractStatusJob;

    /**
     * 매일 새벽 1시에 계약 상태 배치 실행
     * 1단계: 계약완료 처리 (상태 'C' -> 'D')
     * 2단계: 자동연장 처리 (만료된 계약의 자동연장)
     */
    @Scheduled(cron = "0 0 1 * * ?")
    public void runContractStatusBatch() {
        try {
            log.info("계약 상태 배치 작업 시작: {}", LocalDateTime.now());

            JobParameters jobParameters = new JobParametersBuilder()
                    .addLong("timestamp", System.currentTimeMillis())
                    .addString("jobName", "contractStatusJob")
                    .addString("executionDate", LocalDateTime.now().toString())
                    .toJobParameters();

            jobLauncher.run(contractStatusJob, jobParameters);

            log.info("계약 상태 배치 작업 완료: {}", LocalDateTime.now());

        } catch (Exception e) {
            log.error("계약 상태 배치 작업 실행 중 오류 발생: {}", e.getMessage(), e);
        }
    }

    /**
     * 테스트용 스케줄러 (매분 실행)
     * 운영시에는 제거하거나 주석처리 필요
     */
//    @Scheduled(cron = "0 * * * * ?")
    public void runContractStatusBatchForTest() {
        try {
            log.info("[테스트] 계약 상태 배치 작업 시작: {}", LocalDateTime.now());

            JobParameters jobParameters = new JobParametersBuilder()
                    .addLong("timestamp", System.currentTimeMillis())
                    .addString("jobName", "contractStatusJobTest")
                    .addString("executionDate", LocalDateTime.now().toString())
                    .toJobParameters();

            jobLauncher.run(contractStatusJob, jobParameters);

            log.info("[테스트] 계약 상태 배치 작업 완료: {}", LocalDateTime.now());

        } catch (Exception e) {
            log.error("[테스트] 계약 상태 배치 작업 실행 중 오류 발생: {}", e.getMessage(), e);
        }
    }
}