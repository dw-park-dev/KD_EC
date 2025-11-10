package com.kdiwin.kdpp.config.crypto;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;


@RestController
@Slf4j
@RequiredArgsConstructor
public class TestCont {

    private final Map<String,SseEmitter> emitters = new ConcurrentHashMap<>();
    private final EncryptHandler encryptHandler;


    @PostMapping("/test2")
    public ResponseEntity<?> test2(@RequestPart MultipartFile file) {
        Path mountPath = Path.of("/nas/ppnas");

        try {
            // 디렉터리 존재 여부 확인 (없으면 생성)
            if (!Files.exists(mountPath)) {
                Files.createDirectories(mountPath);
            }

            // 고유 파일명 생성 (중복 방지)
            String uniqueFileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path targetPath = mountPath.resolve(uniqueFileName);

            // 파일 저장 (transferTo 권장)
            file.transferTo(targetPath);

            return ResponseEntity.ok("File uploaded: " + targetPath);
        } catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body("Upload failed: " + e.getMessage());
        }
    }

    @PostMapping("/test")
    public ResponseEntity<?> test(@RequestBody CryptoDto ddto){
        System.out.println("1 : "+ddto);
        CryptoDto cryptoDto = encryptHandler.anotationTest(ddto);
        System.out.println("3 : "+cryptoDto);
        return ResponseEntity.ok().body(cryptoDto);
    }

    @GetMapping("/stream/{clientId}")
    public SseEmitter stream(@PathVariable(name = "clientId") String clientId){
        SseEmitter sseEmitter = new SseEmitter(null);

        sseEmitter.onCompletion(() -> {
            emitters.remove(clientId);
            cleanupEmitter(sseEmitter);
        });
        sseEmitter.onError(e -> {
            emitters.remove(clientId);
            cleanupEmitter(sseEmitter);
        });
        sseEmitter.onTimeout(() -> {
            emitters.remove(clientId);
            cleanupEmitter(sseEmitter);
        });

        emitters.put(clientId,sseEmitter);
        return sseEmitter;
    }

    @GetMapping("/send/{clientCd}")
    public void sendSse(@PathVariable(name = "clientCd") String clientCd,
                        @RequestParam(name = "message", required = false) String message){
        SseEmitter sseEmitter = emitters.get(clientCd);
        if (sseEmitter != null){
            try {
                Map<String,String> map = new HashMap<>();
                map.put("Id",clientCd);
                map.put("mes",message);
                sseEmitter.send(SseEmitter.event().data(map).name("name").reconnectTime(3000));
            }catch (IOException e){
                sseEmitter.completeWithError(e);
            }
        }
    }

    private void cleanupEmitter(SseEmitter sseEmitter){
        try {
            sseEmitter.complete();
        }catch (Exception e){
            System.out.println(e.getMessage());
        }
    }
}
