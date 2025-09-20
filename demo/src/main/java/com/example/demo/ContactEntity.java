package com.example.demo;

import jakarta.persistence.*;

@Entity
@Table(name = "contacts")
public class ContactEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank
    private String name;
    private String profession;
    @Email
    private String email;
    private String contact;
    private String eventType;

    public Long getId () {
        return id;
    }

    public void setId (Long id) {
        this.id = id;
    }

    public String getName () {
        return name;
    }

    public void setName (String name) {
        this.name = name;
    }

    public String getProfession () {
        return profession;
    }

    public void setProfession (String profession) {
        this.profession = profession;
    }

    public String getEmail () {
        return email;
    }

    public void setEmail (String email) {
        this.email = email;
    }

    public String getContact () {
        return contact;
    }

    public void setContact (String contact) {
        this.contact = contact;
    }

    public String getEventType () {
        return eventType;
    }

    public void setEventType (String eventType) {
        this.eventType = eventType;
    }

//    @Override
//    public String toString () {
//        return "ContactEntity{" +
//                "id=" + id +
//                ", name='" + name + '\'' +
//                ", profession='" + profession + '\'' +
//                ", email='" + email + '\'' +
//                ", contact='" + contact + '\'' +
//                ", eventType='" + eventType + '\'' +
//                '}';
//    }
}
