package com.example.pharmaandroidapplication;

import android.os.Bundle;
import android.widget.EditText;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.material.button.MaterialButton;

public class ProfileActivity extends AppCompatActivity {

    private EditText etName, etMobile, etAddress;
    private User user;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_profile);

        etName = findViewById(R.id.etProfileName);
        etMobile = findViewById(R.id.etProfileMobile);
        etAddress = findViewById(R.id.etProfileAddress);

        // Get user object passed from Dashboard
        user = (User) getIntent().getSerializableExtra("USER_OBJECT");

        if (user != null) {
            etName.setText(user.getName());
            etMobile.setText(user.getMobile());
            etAddress.setText(user.getAddress());
        }

        findViewById(R.id.btnSaveProfile).setOnClickListener(v -> {
            Toast.makeText(this, "Changes Saved Locally!", Toast.LENGTH_SHORT).show();
            finish();
        });
    }
}
