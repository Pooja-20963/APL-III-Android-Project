package com.example.pharmaandroidapplication;

import android.os.Bundle;
import android.text.TextUtils;
import android.widget.RatingBar;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.material.button.MaterialButton;
import com.google.android.material.textfield.TextInputEditText;
import com.google.firebase.firestore.FieldValue;
import com.google.firebase.firestore.FirebaseFirestore;
import java.util.HashMap;
import java.util.Map;

public class FeedbackActivity extends AppCompatActivity {

    private TextInputEditText etName, etEmail, etMessage;
    private RatingBar ratingBar;
    private FirebaseFirestore db;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_feedback);

        db = FirebaseFirestore.getInstance();

        etName = findViewById(R.id.etFeedbackName);
        etEmail = findViewById(R.id.etFeedbackEmail);
        etMessage = findViewById(R.id.etFeedbackMessage);
        ratingBar = findViewById(R.id.feedbackRating);
        MaterialButton btnSubmit = findViewById(R.id.btnSubmitFeedback);
        MaterialButton btnBack = findViewById(R.id.btnBackFeedback);

        if (btnBack != null) {
            btnBack.setOnClickListener(v -> finish());
        }

        btnSubmit.setOnClickListener(v -> submitFeedback());
    }

    private void submitFeedback() {
        String name = etName.getText().toString().trim();
        String email = etEmail.getText().toString().trim();
        String message = etMessage.getText().toString().trim();
        float rating = ratingBar.getRating();

        if (TextUtils.isEmpty(name) || TextUtils.isEmpty(email) || TextUtils.isEmpty(message)) {
            Toast.makeText(this, "Please fill all fields", Toast.LENGTH_SHORT).show();
            return;
        }
        
        if (rating == 0) {
            Toast.makeText(this, "Please provide a rating", Toast.LENGTH_SHORT).show();
            return;
        }

        performSubmitFeedback(name, email, message, rating);
    }

    private void performSubmitFeedback(String name, String email, String message, float rating) {
        findViewById(R.id.btnSubmitFeedback).setEnabled(false);
        Toast.makeText(this, "Sending feedback...", Toast.LENGTH_SHORT).show();

        Map<String, Object> feedback = new HashMap<>();
        feedback.put("name", name);
        feedback.put("email", email);
        feedback.put("message", message);
        feedback.put("rating", rating);
        feedback.put("timestamp", FieldValue.serverTimestamp());

        db.collection("feedback")
                .add(feedback)
                .addOnSuccessListener(documentReference -> {
                    Toast.makeText(FeedbackActivity.this, "Feedback submitted! Thank you.", Toast.LENGTH_LONG).show();
                    finish();
                })
                .addOnFailureListener(e -> {
                    findViewById(R.id.btnSubmitFeedback).setEnabled(true);
                    Toast.makeText(FeedbackActivity.this, "Error: " + e.getMessage(), Toast.LENGTH_SHORT).show();
                });
    }
}
