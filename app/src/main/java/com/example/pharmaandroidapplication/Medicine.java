package com.example.pharmaandroidapplication;

import java.io.Serializable;

public class Medicine implements Serializable {
    private String medicineId;
    private String drugName;
    private String drugClass;
    private String usedFor;
    private String dose;
    private String dosageForm;
    private double price;
    private String sideEffects;

    public Medicine(String medicineId, String drugName, String drugClass, String usedFor, String dose, String dosageForm, double price, String sideEffects) {
        this.medicineId = medicineId;
        this.drugName = drugName;
        this.drugClass = drugClass;
        this.usedFor = usedFor;
        this.dose = dose;
        this.dosageForm = dosageForm;
        this.price = price;
        this.sideEffects = sideEffects;
    }

    // Getters
    public String getMedicineId() { return medicineId; }
    public String getDrugName() { return drugName; }
    public String getDrugClass() { return drugClass; }
    public String getUsedFor() { return usedFor; }
    public String getDose() { return dose; }
    public String getDosageForm() { return dosageForm; }
    public double getPrice() { return price; }
    public String getSideEffects() { return sideEffects; }
}