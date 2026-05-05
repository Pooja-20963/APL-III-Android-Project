package com.example.pharmaandroidapplication;

import java.io.Serializable;

public class User implements Serializable {
    private String name;
    private String email;
    private String mobile;
    private String address;

    public User(String name, String email, String mobile, String address) {
        this.name = name;
        this.email = email;
        this.mobile = mobile;
        this.address = address;
    }

    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getMobile() { return mobile; }
    public String getAddress() { return address; }
}