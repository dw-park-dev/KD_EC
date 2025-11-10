package com.kdiwin.kdpp.config.crypto;

import lombok.*;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
@CryptoClass
public class CryptoDto {
    @Crypto
    private String name;
    @Crypto
    private String id;
}
