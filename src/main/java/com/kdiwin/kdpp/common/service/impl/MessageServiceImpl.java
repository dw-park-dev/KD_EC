package com.kdiwin.kdpp.common.service.impl;

import com.kdiwin.kdpp.common.mapper.MessageMapper;
import com.kdiwin.kdpp.common.service.MessageService;
import com.kdiwin.kdpp.util.StringUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class MessageServiceImpl implements MessageService {

    private final MessageMapper messageMapper;

    @Override
    public String getLanguagePack(Map param) {
        List<Map> msgList = messageMapper.selectAllMessage(param);

        boolean isFirst = true;
        StringBuilder sb = new StringBuilder();
        sb.append("WebSquare.WebSquareLang = {");
        for(Map<String, String> msg : msgList) {
            if (isFirst) {
                sb.append(String.format("'%s':'%s'", msg.get("MSG_KEY"), StringUtil.escape(msg.get("MSG_CONTENTS"))));
                isFirst = false;
            } else {
                sb.append(String.format(",'%s':'%s'", msg.get("MSG_KEY"), StringUtil.escape(msg.get("MSG_CONTENTS"))));
            }
        }
        sb.append("};");
        return sb.toString();
    }
}

