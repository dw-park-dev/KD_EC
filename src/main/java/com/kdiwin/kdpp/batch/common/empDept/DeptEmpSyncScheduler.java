package com.kdiwin.kdpp.batch.common.empDept;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.JobParameters;
import org.springframework.batch.core.JobParametersBuilder;
import org.springframework.batch.core.launch.JobLauncher;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Slf4j
@Component
@RequiredArgsConstructor
public class DeptEmpSyncScheduler {

    private final JobLauncher jobLauncher;
    private final Job deptEmpSyncJob;

    /**
     * 매일 새벽 6시 부서/사원 동기화 배치 실행
     */
    @Scheduled(cron = "0 0 6 * * ?")
    public void runDeptEmpSyncBatch() {
        try {
            log.info("부서/사원 동기화 배치 작업 시작: {}", LocalDateTime.now());

            JobParameters jobParameters = new JobParametersBuilder()
                    .addLong("timestamp", System.currentTimeMillis())
                    .addString("jobName", "deptEmpSyncJob")
                    .addString("executionDate", LocalDateTime.now().toString())
                    .toJobParameters();

            jobLauncher.run(deptEmpSyncJob, jobParameters);

            log.info("부서/사원 동기화 배치 작업 완료: {}", LocalDateTime.now());

        } catch (Exception e) {
            log.error("부서/사원 동기화 배치 작업 실행 중 오류 발생: {}", e.getMessage(), e);
        }
    }

    /**
     * 테스트용 스케줄러 (매 10분 실행)
     * 운영시에는 제거하거나 주석처리 필요
     */
//    @Scheduled(cron = "0 */10 * * * ?")
    public void runDeptEmpSyncBatchForTest() {
        try {
            log.info("[테스트] 부서/사원 동기화 배치 작업 시작: {}", LocalDateTime.now());

            JobParameters jobParameters = new JobParametersBuilder()
                    .addLong("timestamp", System.currentTimeMillis())
                    .addString("jobName", "deptEmpSyncJobTest")
                    .addString("executionDate", LocalDateTime.now().toString())
                    .toJobParameters();

            jobLauncher.run(deptEmpSyncJob, jobParameters);

            log.info("[테스트] 부서/사원 동기화 배치 작업 완료: {}", LocalDateTime.now());

        } catch (Exception e) {
            log.error("[테스트] 부서/사원 동기화 배치 작업 실행 중 오류 발생: {}", e.getMessage(), e);
        }
    }
}
