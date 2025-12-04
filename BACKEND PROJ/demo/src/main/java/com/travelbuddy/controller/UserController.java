package com.travelbuddy.controller;

import com.travelbuddy.entity.User;
import com.travelbuddy.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.travelbuddy.dto.LoginRequest;
@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return userService.register(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody LoginRequest loginRequest) {
        boolean status = userService.login(
                    loginRequest.getEmail(),
                    loginRequest.getPassword()
                );

        if (status) {
            return "Login Successful";
        } else {
            return "Invalid Email or Password";
        }
}

