package com.travelbuddy.service;

import com.travelbuddy.entity.Trip;
import com.travelbuddy.repository.TripRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TripService {

    @Autowired
    private TripRepository tripRepo;

    public Trip createTrip(Trip trip) {
        return tripRepo.save(trip);
    }

    public List<Trip> getAllTrips() {
        return tripRepo.findAll();
    }

    public List<Trip> getFemaleTrips() {
        return tripRepo.findByGender("female");
    }
}
