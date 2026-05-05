package com.example.pharmaandroidapplication;

import android.os.Bundle;
import android.text.TextUtils;
import android.widget.EditText;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import com.google.firebase.firestore.FirebaseFirestore;

public class DeleteMedicineActivity extends AppCompatActivity {

    private EditText etMedId;
    private FirebaseFirestore db;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_delete_medicine);

        // Initialize Firestore
        db = FirebaseFirestore.getInstance();
        etMedId = findViewById(R.id.etDeleteMedicineId);

        findViewById(R.id.btnAdminDeleteMedicine).setOnClickListener(v -> {
            String medId = etMedId.getText().toString().trim();

            if (TextUtils.isEmpty(medId)) {
                Toast.makeText(this, "Please enter Medicine ID", Toast.LENGTH_SHORT).show();
                return;
            }

            // Disable button to prevent multiple clicks
            findViewById(R.id.btnAdminDeleteMedicine).setEnabled(false);

            // Delete from Firestore
            db.collection("medicines").document(medId)
                    .delete()
                    .addOnSuccessListener(aVoid -> {
                        Toast.makeText(DeleteMedicineActivity.this, "Medicine removed successfully!", Toast.LENGTH_SHORT).show();
                        finish();
                    })
                    .addOnFailureListener(e -> {
                        findViewById(R.id.btnAdminDeleteMedicine).setEnabled(true);
                        Toast.makeText(DeleteMedicineActivity.this, "Error: " + e.getMessage(), Toast.LENGTH_SHORT).show();
                    });
        });
    }
}
