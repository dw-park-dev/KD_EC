package com.kdiwin.kdpp.batch.contract.status;

import com.kdiwin.kdpp.batch.contract.status.dto.ContMstDto;
import com.kdiwin.kdpp.batch.contract.status.dto.ContRenewalDataDto;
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
public class ContractStatusJobConfig {

    private final JobBuilderFactory jobBuilderFactory;
    private final StepBuilderFactory stepBuilderFactory;
    private final ContractCompletionItemReader contractCompletionItemReader;
    private final ContractCompletionItemProcessor contractCompletionItemProcessor;
    private final ContractCompletionItemWriter contractCompletionItemWriter;
    private final ContractRenewalItemReader contractRenewalItemReader;
    private final ContractRenewalItemProcessor contractRenewalItemProcessor;
    private final ContractRenewalItemWriter contractRenewalItemWriter;

    @Bean
    public Job contractStatusJob() {
        return jobBuilderFactory.get("contractStatusJob")
                .incrementer(new RunIdIncrementer())
                .start(contractCompletionStep())
                .next(contractRenewalStep())
                .build();
    }

    @Bean
    public Step contractCompletionStep() {
        return stepBuilderFactory.get("contractCompletionStep")
                .<ContMstDto, ContMstDto>chunk(100)
                .reader(contractCompletionItemReader)
                .processor(contractCompletionItemProcessor)
                .writer(contractCompletionItemWriter)
                .build();
    }

    @Bean
    public Step contractRenewalStep() {
        return stepBuilderFactory.get("contractRenewalStep")
                .<ContMstDto, ContRenewalDataDto>chunk(100)
                .reader(contractRenewalItemReader)
                .processor(contractRenewalItemProcessor)
                .writer(contractRenewalItemWriter)
                .build();
    }
}