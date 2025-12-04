package com.travelbuddy.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.travelbuddy.entity.Wishlist;

public interface WishlistRepository extends JpaRepository<Wishlist, Long> {
}
