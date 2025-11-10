package com.kdiwin.kdpp.system.repository;

import com.kdiwin.kdpp.system.entity.SystemLogDto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SystemLogRepository extends JpaRepository<SystemLogDto, Long> {
}
