package com.travelbuddy.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.travelbuddy.entity.SOS;
import com.travelbuddy.service.SOSService;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/sos")
public class SOSController {

    @Autowired
    private SOSService service;

    @PostMapping("/send")
    public SOS send(@RequestBody SOS sos) {
        return service.save(sos);
    }

    @GetMapping("/all")
    public List<SOS> getAll() {
        return service.getAll();
    }
}