package com.kdiwin.kdpp.batch.contract.mail;

import lombok.Builder;

@Builder
public record ContractMailBody(
        String from,
        String to,
        String title,
        String mailText
) {
}