package com.example.pharmaandroidapplication;

import java.io.Serializable;

public class Feedback implements Serializable {
    private String name;
    private String email;
    private String message;
    private float rating;
    private String date;

    public Feedback() {
        // Required for Firestore
    }

    public Feedback(String name, String email, String message, float rating, String date) {
        this.name = name;
        this.email = email;
        this.message = message;
        this.rating = rating;
        this.date = date;
    }

    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getMessage() { return message; }
    public float getRating() { return rating; }
    public String getDate() { return date; }
}