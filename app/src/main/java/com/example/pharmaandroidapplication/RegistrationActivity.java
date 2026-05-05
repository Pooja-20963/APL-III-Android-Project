package com.example.pharmaandroidapplication;

import android.content.Intent;
import android.os.Bundle;
import android.text.TextUtils;
import android.util.Patterns;
import android.widget.Button;
import android.widget.EditText;
import android.widget.TextView;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.material.button.MaterialButton;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseUser;
import com.google.firebase.firestore.FirebaseFirestore;
import java.util.HashMap;
import java.util.Map;

public class RegistrationActivity extends AppCompatActivity {

    private EditText etName, etEmail, etPassword, etConfirmPassword, etMobile, etAddress;
    private Button btnRegister;
    private FirebaseAuth mAuth;
    private FirebaseFirestore db;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_registration);

        mAuth = FirebaseAuth.getInstance();
        db = FirebaseFirestore.getInstance();

        MaterialButton btnBack = findViewById(R.id.btnBackRegistration);
        if (btnBack != null) {
            btnBack.setOnClickListener(v -> finish());
        }

        etName = findViewById(R.id.registerName);
        etEmail = findViewById(R.id.registerEmail);
        etPassword = findViewById(R.id.registerPassword);
        etConfirmPassword = findViewById(R.id.registerConfirmPassword);
        etMobile = findViewById(R.id.registerMobile);
        etAddress = findViewById(R.id.registerAddress);
        btnRegister = findViewById(R.id.registerButton);
        
        TextView loginLink = findViewById(R.id.loginLink);
        if (loginLink != null) {
            loginLink.setOnClickListener(v -> {
                startActivity(new Intent(RegistrationActivity.this, LoginActivity.class));
                finish();
            });
        }

        btnRegister.setOnClickListener(v -> performRegistration());
    }

    private void performRegistration() {
        String name = etName.getText().toString().trim();
        String email = etEmail.getText().toString().trim();
        String password = etPassword.getText().toString().trim();
        String confirmPassword = etConfirmPassword.getText().toString().trim();
        String mobile = etMobile.getText().toString().trim();
        String address = etAddress.getText().toString().trim();

        // 1. Validation for Name (Alphabets only)
        if (TextUtils.isEmpty(name)) {
            etName.setError("Name is required");
            return;
        }
        if (!name.matches("^[a-zA-Z\\s]*$")) {
            etName.setError("Name must contain only alphabets");
            return;
        }

        // 2. Email Validation
        if (TextUtils.isEmpty(email)) {
            etEmail.setError("Email is required");
            return;
        }
        if (!Patterns.EMAIL_ADDRESS.matcher(email).matches()) {
            etEmail.setError("Valid email is required");
            return;
        }

        // 3. Password Validation
        if (TextUtils.isEmpty(password) || password.length() < 6) {
            etPassword.setError("Password must be at least 6 characters");
            return;
        }
        if (!password.equals(confirmPassword)) {
            etConfirmPassword.setError("Passwords do not match");
            return;
        }

        // 4. Mobile Validation (Exactly 10 digits)
        if (TextUtils.isEmpty(mobile) || mobile.length() != 10) {
            etMobile.setError("Enter a valid 10-digit mobile number");
            return;
        }

        // 5. Address Validation
        if (TextUtils.isEmpty(address)) {
            etAddress.setError("Address is required");
            return;
        }

        btnRegister.setEnabled(false);
        mAuth.createUserWithEmailAndPassword(email, password)
                .addOnCompleteListener(this, task -> {
                    if (task.isSuccessful()) {
                        FirebaseUser user = mAuth.getCurrentUser();
                        if (user != null) {
                            String userId = user.getUid();
                            Map<String, Object> userData = new HashMap<>();
                            userData.put("name", name);
                            userData.put("email", email);
                            userData.put("mobile", mobile);
                            userData.put("address", address);
                            userData.put("role", "user");

                            db.collection("users").document(userId).set(userData)
                                    .addOnSuccessListener(aVoid -> {
                                        Toast.makeText(RegistrationActivity.this, "Registration Successful!", Toast.LENGTH_SHORT).show();
                                        // Directly redirect to UserDashboard after successful registration
                                        Intent intent = new Intent(RegistrationActivity.this, UserDashboardActivity.class);
                                        intent.putExtra("USER_EMAIL", email);
                                        startActivity(intent);
                                        finish();
                                    })
                                    .addOnFailureListener(e -> {
                                        btnRegister.setEnabled(true);
                                        Toast.makeText(RegistrationActivity.this, "Error: " + e.getMessage(), Toast.LENGTH_SHORT).show();
                                    });
                        }
                    } else {
                        btnRegister.setEnabled(true);
                        Toast.makeText(RegistrationActivity.this, "Error: " + task.getException().getMessage(), Toast.LENGTH_SHORT).show();
                    }
                });
    }
}
