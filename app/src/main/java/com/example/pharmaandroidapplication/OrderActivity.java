package com.example.pharmaandroidapplication;

import android.os.Bundle;
import android.text.TextUtils;
import android.widget.EditText;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.material.button.MaterialButton;
import com.google.firebase.firestore.FieldValue;
import com.google.firebase.firestore.FirebaseFirestore;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

public class OrderActivity extends AppCompatActivity {

    private EditText etMedicineName, etQuantity, etContactName, etAddress;
    private FirebaseFirestore db;
    private String userEmail;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_order);

        db = FirebaseFirestore.getInstance();
        userEmail = getIntent().getStringExtra("USER_EMAIL");

        // Initialize Views
        etMedicineName = findViewById(R.id.etOrderMedicineName);
        etQuantity = findViewById(R.id.etOrderQuantity);
        etContactName = findViewById(R.id.etOrderContactName);
        etAddress = findViewById(R.id.etOrderAddress);

        // Back Button Logic
        MaterialButton btnBack = findViewById(R.id.btnBackOrder);
        if (btnBack != null) {
            btnBack.setOnClickListener(v -> finish());
        }

        findViewById(R.id.btnSubmitOrder).setOnClickListener(v -> performOrder());
    }

    private void performOrder() {
        String medName = etMedicineName.getText().toString().trim();
        String qty = etQuantity.getText().toString().trim();
        String contact = etContactName.getText().toString().trim();
        String address = etAddress.getText().toString().trim();
        String date = new SimpleDateFormat("yyyy-MM-dd", Locale.getDefault()).format(new Date());

        if (TextUtils.isEmpty(medName) || TextUtils.isEmpty(qty) || TextUtils.isEmpty(contact) || TextUtils.isEmpty(address)) {
            Toast.makeText(this, "Please fill all fields", Toast.LENGTH_SHORT).show();
            return;
        }

        if (userEmail == null) {
            Toast.makeText(this, "Session error. Please login again.", Toast.LENGTH_SHORT).show();
            return;
        }

        findViewById(R.id.btnSubmitOrder).setEnabled(false);
        Toast.makeText(this, "Placing your request...", Toast.LENGTH_SHORT).show();

        // Prepare professional order data
        Map<String, Object> order = new HashMap<>();
        order.put("user_email", userEmail);
        order.put("medicine_name", medName);
        order.put("quantity", qty);
        order.put("contact_person", contact);
        order.put("delivery_address", address);
        order.put("date", date);
        order.put("status", "Pending");
        order.put("timestamp", FieldValue.serverTimestamp());

        // Save to Firestore
        db.collection("orders")
                .add(order)
                .addOnSuccessListener(documentReference -> {
                    Toast.makeText(OrderActivity.this, "Order Requested Successfully!", Toast.LENGTH_LONG).show();
                    finish(); 
                })
                .addOnFailureListener(e -> {
                    findViewById(R.id.btnSubmitOrder).setEnabled(true);
                    Toast.makeText(OrderActivity.this, "Failed to place order: " + e.getMessage(), Toast.LENGTH_SHORT).show();
                });
    }
}
