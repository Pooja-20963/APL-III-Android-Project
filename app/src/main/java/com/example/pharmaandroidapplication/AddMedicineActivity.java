package com.example.pharmaandroidapplication;

import android.os.Bundle;
import android.text.TextUtils;
import android.util.Log;
import android.widget.ArrayAdapter;
import android.widget.AutoCompleteTextView;
import android.widget.EditText;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.material.button.MaterialButton;
import com.google.firebase.firestore.FirebaseFirestore;
import java.util.HashMap;
import java.util.Map;

public class AddMedicineActivity extends AppCompatActivity {

    private EditText etMedId, etName, etDrugClass, etDose, etPrice, etUsedFor, etSideEffects;
    private AutoCompleteTextView spinnerDosageForm;
    private FirebaseFirestore db;
    private static final String TAG = "AddMedicineActivity";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_add_medicine);

        db = FirebaseFirestore.getInstance();

        // Initialize Views
        etMedId = findViewById(R.id.etAdminMedicineId);
        etName = findViewById(R.id.etAdminDrugName);
        etDrugClass = findViewById(R.id.etAdminDrugClass);
        spinnerDosageForm = findViewById(R.id.spinnerDosageForm);
        etDose = findViewById(R.id.etAdminDose);
        etPrice = findViewById(R.id.etAdminPrice);
        etUsedFor = findViewById(R.id.etAdminUsedFor);
        etSideEffects = findViewById(R.id.etAdminSideEffects);

        // Back Button
        MaterialButton btnBack = findViewById(R.id.btnBackAddMedicine);
        if (btnBack != null) {
            btnBack.setOnClickListener(v -> finish());
        }

        // Setup Dropdown for Dosage Form
        String[] dosageForms = {"Tablet", "Capsule", "Syrup", "Injection", "Ointment", "Drops"};
        ArrayAdapter<String> adapter = new ArrayAdapter<>(this, android.R.layout.simple_list_item_1, dosageForms);
        spinnerDosageForm.setAdapter(adapter);

        findViewById(R.id.btnAdminAddMedicine).setOnClickListener(v -> saveMedicine());
    }

    private void saveMedicine() {
        Log.d(TAG, "saveMedicine: Button Clicked");

        String id = etMedId.getText().toString().trim();
        String name = etName.getText().toString().trim();
        String dClass = etDrugClass.getText().toString().trim();
        String form = spinnerDosageForm.getText().toString().trim();
        String dose = etDose.getText().toString().trim();
        String priceStr = etPrice.getText().toString().trim();
        String usedFor = etUsedFor.getText().toString().trim();
        String sideEffects = etSideEffects.getText().toString().trim();

        if (TextUtils.isEmpty(id) || TextUtils.isEmpty(name) || TextUtils.isEmpty(form) || TextUtils.isEmpty(priceStr)) {
            Toast.makeText(this, "Key fields (ID, Name, Form, Price) are missing", Toast.LENGTH_SHORT).show();
            Log.e(TAG, "Validation failed: Some fields are empty");
            return;
        }

        try {
            double price = Double.parseDouble(priceStr);
            
            Toast.makeText(this, "Uploading to Firebase...", Toast.LENGTH_SHORT).show();
            findViewById(R.id.btnAdminAddMedicine).setEnabled(false);

            Map<String, Object> medicine = new HashMap<>();
            medicine.put("med_id", id);
            medicine.put("drug_name", name);
            medicine.put("drug_class", dClass);
            medicine.put("dose", dose);
            medicine.put("form", form);
            medicine.put("price", price);
            medicine.put("used_for", usedFor);
            medicine.put("side_effects", sideEffects);

            Log.d(TAG, "Attempting to save medicine with ID: " + id);

            db.collection("medicines").document(id)
                    .set(medicine)
                    .addOnSuccessListener(aVoid -> {
                        Log.d(TAG, "Medicine successfully added to Firestore");
                        Toast.makeText(AddMedicineActivity.this, "Success: Added to Stock!", Toast.LENGTH_LONG).show();
                        finish();
                    })
                    .addOnFailureListener(e -> {
                        Log.e(TAG, "Error adding medicine", e);
                        findViewById(R.id.btnAdminAddMedicine).setEnabled(true);
                        Toast.makeText(AddMedicineActivity.this, "Firebase Error: " + e.getMessage(), Toast.LENGTH_LONG).show();
                    });

        } catch (NumberFormatException e) {
            Toast.makeText(this, "Invalid Price format", Toast.LENGTH_SHORT).show();
            Log.e(TAG, "Price parsing failed", e);
        }
    }
}
