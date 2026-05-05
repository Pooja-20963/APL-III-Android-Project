package com.example.pharmaandroidapplication;

import android.os.Bundle;
import android.text.TextUtils;
import android.widget.ArrayAdapter;
import android.widget.AutoCompleteTextView;
import android.widget.EditText;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.material.button.MaterialButton;
import com.google.firebase.firestore.FirebaseFirestore;
import java.util.HashMap;
import java.util.Map;

public class UpdateMedicineActivity extends AppCompatActivity {

    private EditText etMedId, etNewValue;
    private AutoCompleteTextView spinnerField;
    private FirebaseFirestore db;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_update_medicine);

        db = FirebaseFirestore.getInstance();

        etMedId = findViewById(R.id.etUpdateMedicineId);
        spinnerField = findViewById(R.id.spinnerUpdateField); // Changed to dropdown
        etNewValue = findViewById(R.id.etUpdateValue);

        // Setup Dropdown for fields
        String[] fields = {"Drug Name", "Drug Class", "Dose", "Form", "Price", "Used For", "Side Effects"};
        ArrayAdapter<String> adapter = new ArrayAdapter<>(this, android.R.layout.simple_list_item_1, fields);
        spinnerField.setAdapter(adapter);

        findViewById(R.id.btnAdminUpdateMedicine).setOnClickListener(v -> {
            String medId = etMedId.getText().toString().trim();
            String selectedField = spinnerField.getText().toString().trim();
            String newValue = etNewValue.getText().toString().trim();

            if (TextUtils.isEmpty(medId) || TextUtils.isEmpty(selectedField) || TextUtils.isEmpty(newValue)) {
                Toast.makeText(this, "Please fill all fields", Toast.LENGTH_SHORT).show();
                return;
            }

            // Internal Firestore field mapping
            String firestoreField = "";
            switch (selectedField) {
                case "Drug Name": firestoreField = "drug_name"; break;
                case "Drug Class": firestoreField = "drug_class"; break;
                case "Dose": firestoreField = "dose"; break;
                case "Form": firestoreField = "form"; break;
                case "Price": firestoreField = "price"; break;
                case "Used For": firestoreField = "used_for"; break;
                case "Side Effects": firestoreField = "side_effects"; break;
            }

            Map<String, Object> update = new HashMap<>();
            if (firestoreField.equals("price")) {
                try {
                    update.put(firestoreField, Double.parseDouble(newValue));
                } catch (NumberFormatException e) {
                    Toast.makeText(this, "Price must be a number", Toast.LENGTH_SHORT).show();
                    return;
                }
            } else {
                update.put(firestoreField, newValue);
            }

            findViewById(R.id.btnAdminUpdateMedicine).setEnabled(false);

            db.collection("medicines").document(medId)
                    .update(update)
                    .addOnSuccessListener(aVoid -> {
                        Toast.makeText(UpdateMedicineActivity.this, "Update Successful!", Toast.LENGTH_SHORT).show();
                        finish();
                    })
                    .addOnFailureListener(e -> {
                        findViewById(R.id.btnAdminUpdateMedicine).setEnabled(true);
                        Toast.makeText(UpdateMedicineActivity.this, "Update Failed: Check Medicine ID", Toast.LENGTH_SHORT).show();
                    });
        });
    }
}
