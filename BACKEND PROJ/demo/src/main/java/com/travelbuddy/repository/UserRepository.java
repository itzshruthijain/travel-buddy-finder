package com.travelbuddy.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.travelbuddy.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
}
