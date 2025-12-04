package com.travelbuddy.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.travelbuddy.entity.Trip;
import java.util.List;

public interface TripRepository extends JpaRepository<Trip, Long> {
    List<Trip> findByGender(String gender);
}

