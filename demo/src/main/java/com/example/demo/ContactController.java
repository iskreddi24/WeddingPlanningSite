package com.example.demo;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")  // allow your frontend
@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactRepository repo;

    public ContactController(ContactRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public ResponseEntity<ContactEntity> saveContact(@RequestBody ContactEntity contact) {
        ContactEntity saved = repo.save(contact);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<List<ContactEntity>> getAllContacts() {
        return (ResponseEntity<List<ContactEntity>>) ResponseEntity.ok(repo.findAll());
    }
}
