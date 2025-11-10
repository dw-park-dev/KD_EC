package com.kdiwin.kdpp.config.crypto.exception;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
@Slf4j
public class CryptoExceptionController {

    @ExceptionHandler
    public ResponseEntity<?> exceptionHandler(CryptoException e) {
        return ResponseEntity.status(e.httpStatus).body(new CryptoException(e.httpStatus, e.result,e.value));
    }
}
