package com.project.global.exception;
import org.springframework.http.*; import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestControllerAdvice
public class GlobalExceptionHandler {
  @ExceptionHandler(ApiException.class)
  public ResponseEntity<?> handleApi(ApiException ex) {
    HttpStatus st = HttpStatus.BAD_REQUEST;
    if (ex.getCode() == ErrorCode.TIMEOUT) st = HttpStatus.GATEWAY_TIMEOUT;
    return ResponseEntity.status(st).body(Map.of("message", ex.getMessage(), "code", ex.getCode().name(), "details", ex.getDetails()));
  }
  @ExceptionHandler(Exception.class)
  public ResponseEntity<?> handleOther(Exception ex) {
    return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("message", ex.getMessage(), "code", ErrorCode.INTERNAL_ERROR.name()));
  }
}