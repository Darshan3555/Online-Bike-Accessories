package com.example.bikeshop.service;

import com.example.bikeshop.Entity.User;
import com.example.bikeshop.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository repo;

    public boolean register(User user) {
        if (repo.findByEmail(user.getEmail()) != null) return false;
        repo.save(user);
        return true;
    }

    public boolean login(String email, String password) {
        User user = repo.findByEmail(email);
        return user != null && user.getPassword().equals(password);
    }
}
