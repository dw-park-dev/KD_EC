package com.kdiwin.kdpp.batch.common.empDept;

import com.kdiwin.kdpp.batch.common.empDept.dto.ComDeptDto;
import com.kdiwin.kdpp.batch.common.empDept.dto.ComEmpDto;
import com.kdiwin.kdpp.batch.common.empDept.dto.DeptInfoDto;
import com.kdiwin.kdpp.batch.common.empDept.dto.UserInfoDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.Step;
import org.springframework.batch.core.configuration.annotation.EnableBatchProcessing;
import org.springframework.batch.core.configuration.annotation.JobBuilderFactory;
import org.springframework.batch.core.configuration.annotation.StepBuilderFactory;
import org.springframework.batch.core.launch.support.RunIdIncrementer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Slf4j
@Configuration
@EnableBatchProcessing
@RequiredArgsConstructor
public class DeptEmpSyncJobConfig {

    private final JobBuilderFactory jobBuilderFactory;
    private final StepBuilderFactory stepBuilderFactory;

    // Readers
    private final DeptInfoItemReader deptInfoItemReader;
    private final UserInfoItemReader userInfoItemReader;

    // Processors
    private final DeptInfoItemProcessor deptInfoItemProcessor;
    private final UserInfoItemProcessor userInfoItemProcessor;

    // Writers
    private final ComDeptItemWriter comDeptItemWriter;
    private final ComEmpItemWriter comEmpItemWriter;

    @Bean
    public Job deptEmpSyncJob() {
        return jobBuilderFactory.get("deptEmpSyncJob")
                .incrementer(new RunIdIncrementer())
                .start(deptSyncStep())
                .next(empSyncStep())
                .build();
    }

    @Bean
    public Step deptSyncStep() {
        return stepBuilderFactory.get("deptSyncStep")
                .<DeptInfoDto, ComDeptDto>chunk(100)
                .reader(deptInfoItemReader)
                .processor(deptInfoItemProcessor)
                .writer(comDeptItemWriter)
                .build();
    }

    @Bean
    public Step empSyncStep() {
        return stepBuilderFactory.get("empSyncStep")
                .<UserInfoDto, ComEmpDto>chunk(100)
                .reader(userInfoItemReader)
                .processor(userInfoItemProcessor)
                .writer(comEmpItemWriter)
                .build();
    }
}
