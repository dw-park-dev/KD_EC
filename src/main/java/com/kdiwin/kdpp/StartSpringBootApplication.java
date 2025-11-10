package com.kdiwin.kdpp;

import org.springframework.batch.core.configuration.annotation.EnableBatchProcessing;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.web.servlet.ServletRegistrationBean;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.EnableAspectJAutoProxy;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableAspectJAutoProxy
@EnableFeignClients
@EnableBatchProcessing  // 이 애노테이션이 있는지 확인
@EnableScheduling       // 스케줄링용
public class StartSpringBootApplication {

    public static void main(String[] args) {
        SpringApplication.run(StartSpringBootApplication.class, args);
    }
    
    @Bean
    public ServletRegistrationBean<?> getServletRegistrationBean() {
        ServletRegistrationBean<?> websquareServlet = new ServletRegistrationBean<>(
                new websquare.http.DefaultRequestDispatcher());
        websquareServlet.addUrlMappings("*.wq");
        
        return websquareServlet;
    }
}
