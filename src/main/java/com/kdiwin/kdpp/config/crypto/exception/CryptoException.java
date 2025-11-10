package com.kdiwin.kdpp.config.crypto.exception;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;

@AllArgsConstructor
public class CryptoException extends RuntimeException{
    HttpStatus httpStatus;
    String result;
    Object value;
}
