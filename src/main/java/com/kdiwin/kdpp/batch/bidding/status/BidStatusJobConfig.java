package com.kdiwin.kdpp.batch.bidding.status;

import com.kdiwin.kdpp.batch.bidding.status.dto.BidMaster;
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
public class BidStatusJobConfig {

    private final JobBuilderFactory jobBuilderFactory;
    private final StepBuilderFactory stepBuilderFactory;
    private final BidStatusItemReader bidStatusItemReader;
    private final BidStatusItemProcessor bidStatusItemProcessor;
    private final BidStatusItemWriter bidStatusItemWriter;

    @Bean
    public Job bidStatusJob() {
        return jobBuilderFactory.get("bidStatusJob")
                .incrementer(new RunIdIncrementer())
                .start(bidStatusStep())
                .build();
    }

    @Bean
    public Step bidStatusStep() {
        return stepBuilderFactory.get("bidStatusStep")
                .<BidMaster, BidMaster>chunk(100)
                .reader(bidStatusItemReader)
                .processor(bidStatusItemProcessor)
                .writer(bidStatusItemWriter)
                .build();
    }
}