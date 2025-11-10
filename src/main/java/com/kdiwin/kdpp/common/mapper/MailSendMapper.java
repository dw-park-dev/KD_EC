package com.kdiwin.kdpp.common.mapper;

import com.kdiwin.kdpp.common.dto.MailSendLogDto;
import org.apache.ibatis.annotations.Mapper;
@Mapper
public interface MailSendMapper {
    void insertMailLog(MailSendLogDto mailLogDto);
}
