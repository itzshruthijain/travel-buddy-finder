package com.travelbuddy.controller;   

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.travelbuddy.entity.Chat;
import com.travelbuddy.service.ChatService;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/chat")
public class ChatController {

    @Autowired
    private ChatService service;

    @PostMapping("/send")
    public Chat send(@RequestBody Chat msg) {
        return service.saveMessage(msg);
    }

    @GetMapping("/all")
    public List<Chat> getAll() {
        return service.getAllMessages();
    }
}