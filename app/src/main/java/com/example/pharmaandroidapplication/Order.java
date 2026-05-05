package com.example.pharmaandroidapplication;

import java.io.Serializable;

public class Order implements Serializable {
    private int id;
    private String firestoreId; // Unique ID from Firebase
    private String userEmail;
    private String userName;
    private String userPhone;
    private String userAddress;
    private String medicineName;
    private String quantity;
    private String status;
    private String date;

    // For User Dashboard (simple)
    public Order(String medicineName, String quantity, String status, String date) {
        this.medicineName = medicineName;
        this.quantity = quantity;
        this.status = status;
        this.date = date;
    }

    // For Admin Dashboard (detailed)
    public Order(int id, String userName, String userPhone, String userAddress, String medicineName, String quantity, String date, String status) {
        this.id = id;
        this.userName = userName;
        this.userPhone = userPhone;
        this.userAddress = userAddress;
        this.medicineName = medicineName;
        this.quantity = quantity;
        this.date = date;
        this.status = status;
    }

    // Getters and Setters
    public int getId() { return id; }
    public String getFirestoreId() { return firestoreId; }
    public void setFirestoreId(String firestoreId) { this.firestoreId = firestoreId; }
    
    public String getUserName() { return userName; }
    public String getUserPhone() { return userPhone; }
    public String getUserAddress() { return userAddress; }
    public String getMedicineName() { return medicineName; }
    public String getQuantity() { return quantity; }
    public String getStatus() { return status; }
    public String getDate() { return date; }
    public String getUserEmail() { return userEmail; }
}