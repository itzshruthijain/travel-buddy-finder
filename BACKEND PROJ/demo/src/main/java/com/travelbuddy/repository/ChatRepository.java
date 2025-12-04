package com.travelbuddy.repository;   // 👈 same package as WishlistRepository

import org.springframework.data.jpa.repository.JpaRepository;

import com.travelbuddy.entity.Chat;

public interface ChatRepository extends JpaRepository<Chat, Long> {
}