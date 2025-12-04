package com.travelbuddy.service;   // 👈 use your actual package name

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.travelbuddy.entity.Chat;
import com.travelbuddy.repository.ChatRepository;

@Service
public class ChatService {

    @Autowired
    private ChatRepository repo;

    public Chat saveMessage(Chat msg) {
        return repo.save(msg);
    }

    public List<Chat> getAllMessages() {
        return repo.findAll();
    }
}