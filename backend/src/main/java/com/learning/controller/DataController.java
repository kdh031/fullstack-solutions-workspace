package com.learning.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:4200", "http://localhost:5173"}) // Angular & React
public class DataController {

    public record DataResponse(String message) {}

    @GetMapping("/data")
    public DataResponse getData() {
        return new DataResponse("Hello from your local Java 21 backend JSON object!");
    }
}