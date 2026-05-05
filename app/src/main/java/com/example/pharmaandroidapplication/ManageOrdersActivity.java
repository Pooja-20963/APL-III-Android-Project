package com.example.pharmaandroidapplication;

import android.os.Bundle;
import android.text.Editable;
import android.text.TextWatcher;
import android.widget.EditText;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import androidx.appcompat.widget.Toolbar;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.google.firebase.firestore.FirebaseFirestore;
import com.google.firebase.firestore.Query;
import java.util.ArrayList;
import java.util.List;

public class ManageOrdersActivity extends AppCompatActivity implements OrderRequestAdapter.OnOrderActionListener {

    private RecyclerView recyclerView;
    private OrderRequestAdapter adapter;
    private FirebaseFirestore db;
    private EditText etSearch;
    private List<Order> allOrders;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_manage_orders);

        db = FirebaseFirestore.getInstance();
        recyclerView = findViewById(R.id.rvOrderRequests);
        etSearch = findViewById(R.id.etSearchOrders);

        Toolbar toolbar = findViewById(R.id.manageOrdersToolbar);
        if (toolbar != null) {
            setSupportActionBar(toolbar);
            toolbar.setNavigationOnClickListener(v -> finish());
        }

        // Setup RecyclerView
        recyclerView.setLayoutManager(new LinearLayoutManager(this));
        allOrders = new ArrayList<>();
        adapter = new OrderRequestAdapter(allOrders, this);
        recyclerView.setAdapter(adapter);

        fetchAllOrdersFromFirestore();

        etSearch.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {}

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                filter(s.toString());
            }

            @Override
            public void afterTextChanged(Editable s) {}
        });
    }

    private void fetchAllOrdersFromFirestore() {
        // We need user details too. For Firestore, it's best to store user info inside the order
        // OR fetch all users first. For now, we'll fetch orders and assume info is inside or fetch user details.
        
        db.collection("orders")
                .orderBy("timestamp", Query.Direction.DESCENDING)
                .get()
                .addOnSuccessListener(queryDocumentSnapshots -> {
                    allOrders.clear();
                    for (com.google.firebase.firestore.DocumentSnapshot doc : queryDocumentSnapshots) {
                        String email = doc.getString("user_email");
                        // We fetch user details for each order to show Name, Phone, Address
                        fetchUserDetailsForOrder(doc, email);
                    }
                });
    }

    private void fetchUserDetailsForOrder(com.google.firebase.firestore.DocumentSnapshot orderDoc, String email) {
        db.collection("users").whereEqualTo("email", email).get()
                .addOnSuccessListener(userSnapshots -> {
                    if (!userSnapshots.isEmpty()) {
                        com.google.firebase.firestore.DocumentSnapshot userDoc = userSnapshots.getDocuments().get(0);
                        Order order = new Order(
                                orderDoc.getId().hashCode(), // temp int id for compatibility
                                userDoc.getString("name"),
                                userDoc.getString("mobile"),
                                userDoc.getString("address"),
                                orderDoc.getString("medicine_name"),
                                orderDoc.getString("quantity"),
                                orderDoc.getString("date"),
                                orderDoc.getString("status")
                        );
                        // Store the actual Firestore ID for updates
                        order.setFirestoreId(orderDoc.getId()); 
                        
                        allOrders.add(order);
                        adapter.notifyDataSetChanged();
                    }
                });
    }

    private void filter(String query) {
        List<Order> filteredList = new ArrayList<>();
        for (Order order : allOrders) {
            if ((order.getUserName() != null && order.getUserName().toLowerCase().contains(query.toLowerCase())) || 
                (order.getMedicineName() != null && order.getMedicineName().toLowerCase().contains(query.toLowerCase()))) {
                filteredList.add(order);
            }
        }
        adapter.updateList(filteredList);
    }

    @Override
    public void onAccept(Order order) {
        updateStatus(order.getFirestoreId(), "Accepted");
    }

    @Override
    public void onDeny(Order order) {
        updateStatus(order.getFirestoreId(), "Denied");
    }

    private void updateStatus(String firestoreId, String status) {
        if (firestoreId == null) return;
        
        db.collection("orders").document(firestoreId)
                .update("status", status)
                .addOnSuccessListener(aVoid -> {
                    Toast.makeText(this, "Order " + status, Toast.LENGTH_SHORT).show();
                    fetchAllOrdersFromFirestore(); // Refresh
                })
                .addOnFailureListener(e -> {
                    Toast.makeText(this, "Failed to update: " + e.getMessage(), Toast.LENGTH_SHORT).show();
                });
    }
}
