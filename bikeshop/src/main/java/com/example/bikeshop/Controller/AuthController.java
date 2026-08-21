package com.example.bikeshop.Controller;

import com.example.bikeshop.Entity.User;
import com.example.bikeshop.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public String register(@RequestBody User user) {
        return userService.register(user) ? "Registered successfully!" : "Email already exists!";
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {
        return userService.login(user.getEmail(), user.getPassword()) ? "Login successful!" : "Invalid credentials!";
    }
}
