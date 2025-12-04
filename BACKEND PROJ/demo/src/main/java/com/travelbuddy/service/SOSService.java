package com.travelbuddy.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.travelbuddy.entity.SOS;
import com.travelbuddy.repository.SOSRepository;

@Service
public class SOSService {

    @Autowired
    private SOSRepository repo;

    public SOS save(SOS sos) {
        return repo.save(sos);
    }

    public List<SOS> getAll() {
        return repo.findAll();
    }
}