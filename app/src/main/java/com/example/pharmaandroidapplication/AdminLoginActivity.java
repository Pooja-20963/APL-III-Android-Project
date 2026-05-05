package com.example.pharmaandroidapplication;

import android.content.Intent;
import android.os.Bundle;
import android.text.TextUtils;
import android.util.Log;
import android.widget.Button;
import android.widget.EditText;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.material.button.MaterialButton;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.firestore.FirebaseFirestore;
import java.util.HashMap;
import java.util.Map;

public class AdminLoginActivity extends AppCompatActivity {

    private FirebaseAuth mAuth;
    private FirebaseFirestore db;
    private static final String TAG = "AdminLogin";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_admin_login);

        mAuth = FirebaseAuth.getInstance();
        db = FirebaseFirestore.getInstance();

        // Fixed Back Button on Admin Login Page
        MaterialButton btnBack = findViewById(R.id.btnBackAdminLogin);
        if (btnBack != null) {
            btnBack.setOnClickListener(v -> {
                // Return to Home Activity
                Intent intent = new Intent(AdminLoginActivity.this, HomeActivity.class);
                intent.setFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
                startActivity(intent);
                finish();
            });
        }

        final EditText emailInput = findViewById(R.id.adminEmailInput);
        final EditText passwordInput = findViewById(R.id.adminPasswordInput);
        Button loginBtn = findViewById(R.id.adminLoginButton);

        loginBtn.setOnClickListener(v -> {
            String email = emailInput.getText().toString().trim();
            String password = passwordInput.getText().toString().trim();

            if (TextUtils.isEmpty(email) || TextUtils.isEmpty(password)) {
                Toast.makeText(this, "Please enter all fields", Toast.LENGTH_SHORT).show();
                return;
            }

            if (!email.equals("admin@pharmapulse.com")) {
                Toast.makeText(this, "Unauthorized Email", Toast.LENGTH_SHORT).show();
                return;
            }

            loginBtn.setEnabled(false);
            Toast.makeText(this, "Connecting to Firebase...", Toast.LENGTH_SHORT).show();

            mAuth.signInWithEmailAndPassword(email, password)
                    .addOnCompleteListener(this, task -> {
                        if (task.isSuccessful()) {
                            checkAndPopulateData();
                        } else {
                            loginBtn.setEnabled(true);
                            String error = task.getException() != null ? task.getException().getMessage() : "Unknown Error";
                            Log.e(TAG, "Login failed: " + error);
                            
                            if (error.contains("network error") || error.contains("timeout")) {
                                Toast.makeText(AdminLoginActivity.this, "Network Issue: Please check internet or restart emulator", Toast.LENGTH_LONG).show();
                            } else if (error.contains("no user record")) {
                                createAdminAccount(email, password, loginBtn);
                            } else {
                                Toast.makeText(AdminLoginActivity.this, "Login Failed: " + error, Toast.LENGTH_LONG).show();
                            }
                        }
                    });
        });
    }

    private void createAdminAccount(String email, String password, Button loginBtn) {
        Toast.makeText(this, "Creating Admin Account...", Toast.LENGTH_SHORT).show();
        mAuth.createUserWithEmailAndPassword(email, password)
                .addOnCompleteListener(this, task -> {
                    if (task.isSuccessful()) {
                        String userId = mAuth.getCurrentUser().getUid();
                        Map<String, Object> admin = new HashMap<>();
                        admin.put("name", "System Admin");
                        admin.put("email", email);
                        admin.put("role", "admin");

                        db.collection("users").document(userId).set(admin)
                                .addOnSuccessListener(aVoid -> checkAndPopulateData())
                                .addOnFailureListener(e -> {
                                    loginBtn.setEnabled(true);
                                    Toast.makeText(this, "Database Error: " + e.getMessage(), Toast.LENGTH_SHORT).show();
                                });
                    } else {
                        loginBtn.setEnabled(true);
                        Toast.makeText(this, "Setup Failed: " + task.getException().getMessage(), Toast.LENGTH_SHORT).show();
                    }
                });
    }

    private void checkAndPopulateData() {
        Toast.makeText(AdminLoginActivity.this, "Login Successful!", Toast.LENGTH_SHORT).show();
        startActivity(new Intent(this, AdminDashboardActivity.class));
        finish();
        
        db.collection("medicines").limit(1).get().addOnSuccessListener(queryDocumentSnapshots -> {
            if (queryDocumentSnapshots.isEmpty()) {
                prePopulateMedicines();
            }
        });
    }

    private void prePopulateMedicines() {
        addMed("101", "Paracetamol", "Analgesic", "500mg", "Tablet", 50.0);
        addMed("102", "Amoxicillin", "Antibiotic", "250mg", "Capsule", 100.0);
        addMed("103", "Cetirizine", "Antihistamine", "10mg", "Tablet", 15.0);
        addMed("104", "Metformin", "Antidiabetic", "500mg", "Tablet", 40.0);
        addMed("105", "Pantoprazole", "PPI", "40mg", "Tablet", 30.0);
        addMed("106", "Ibuprofen", "NSAID", "400mg", "Tablet", 20.0);
        addMed("107", "Azithromycin", "Antibiotic", "500mg", "Tablet", 75.0);
        addMed("108", "Dolo 650", "Analgesic", "650mg", "Tablet", 28.0);
        addMed("109", "ORS Solution", "Electrolyte", "200ml", "Syrup", 35.0);
        addMed("110", "Betadine", "Antiseptic", "15g", "Ointment", 45.0);
        addMed("111", "Losartan", "ARB", "50mg", "Tablet", 55.0);
        addMed("112", "Biphasic Isophane", "Synthetic", "50mg", "Injection", 300.0);
    }

    private void addMed(String id, String name, String cls, String dose, String form, double price) {
        Map<String, Object> m = new HashMap<>();
        m.put("med_id", id);
        m.put("drug_name", name);
        m.put("drug_class", cls);
        m.put("dose", dose);
        m.put("form", form);
        m.put("price", price);
        db.collection("medicines").document(id).set(m);
    }
}
