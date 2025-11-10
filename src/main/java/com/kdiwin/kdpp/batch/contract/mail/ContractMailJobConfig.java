package com.kdiwin.kdpp.batch.contract.mail;

import com.kdiwin.kdpp.batch.contract.mail.dto.ContractMailDto;
import lombok.RequiredArgsConstructor;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.Step;
import org.springframework.batch.core.configuration.annotation.JobBuilderFactory;
import org.springframework.batch.core.configuration.annotation.StepBuilderFactory;
import org.springframework.batch.core.launch.support.RunIdIncrementer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@RequiredArgsConstructor
public class ContractMailJobConfig {

    private final JobBuilderFactory jobBuilderFactory;
    private final StepBuilderFactory stepBuilderFactory;
    private final ContractMailItemReader itemReader;
    private final ContractMailItemProcessor itemProcessor;
    private final ContractMailItemWriter itemWriter;

    @Bean
    public Job contractMailJob() {
        return jobBuilderFactory.get("contractMailJob")
                .incrementer(new RunIdIncrementer())
                .start(contractMailStep())
                .build();
    }

    @Bean
    public Step contractMailStep() {
        return stepBuilderFactory.get("contractMailStep")
                .<ContractMailDto, ContractMailDto>chunk(50)
                .reader(itemReader)
                .processor(itemProcessor)
                .writer(itemWriter)
                .build();
    }
}