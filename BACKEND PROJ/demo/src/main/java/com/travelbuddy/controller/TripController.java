package com.travelbuddy.controller;

import com.travelbuddy.entity.Trip;
import com.travelbuddy.service.TripService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/trip")
public class TripController {

    @Autowired
    private TripService tripService;

    @PostMapping("/create")
    public Trip create(@RequestBody Trip trip) {
        return tripService.createTrip(trip);
    }

    @GetMapping("/all")
    public List<Trip> getTrips() {
        return tripService.getAllTrips();
    }

    @GetMapping("/female")
    public List<Trip> getFemaleTrips() {
        return tripService.getFemaleTrips();
    }
}
