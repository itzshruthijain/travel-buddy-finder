package com.travelbuddy.service;   // 👈 use your actual package name

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.travelbuddy.entity.Wishlist;
import com.travelbuddy.repository.WishlistRepository;

@Service
public class WishlistService {

    @Autowired
    private WishlistRepository repo;

    public Wishlist addItem(Wishlist item) {
        return repo.save(item);
    }

    public List<Wishlist> getAll() {
        return repo.findAll();
    }
}
