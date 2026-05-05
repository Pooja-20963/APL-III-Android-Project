package com.example.pharmaandroidapplication;

import android.content.Intent;
import android.os.Bundle;
import android.view.MenuItem;
import android.view.View;
import android.widget.TextView;
import android.widget.Toast;
import androidx.activity.OnBackPressedCallback;
import androidx.annotation.NonNull;
import androidx.appcompat.app.ActionBarDrawerToggle;
import androidx.appcompat.app.AppCompatActivity;
import androidx.appcompat.widget.Toolbar;
import androidx.core.view.GravityCompat;
import androidx.drawerlayout.widget.DrawerLayout;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.google.android.material.navigation.NavigationView;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.firestore.FirebaseFirestore;
import com.google.firebase.firestore.Query;
import java.util.ArrayList;
import java.util.List;

public class UserDashboardActivity extends AppCompatActivity implements NavigationView.OnNavigationItemSelectedListener {

    private DrawerLayout drawerLayout;
    private User currentUser;
    private RecentOrderAdapter adapter;
    private List<Order> orderList;
    private FirebaseFirestore db;
    private FirebaseAuth mAuth;
    private String userEmail;
    private TextView tvActiveOrders, tvStockItems;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_user_dashboard);

        db = FirebaseFirestore.getInstance();
        mAuth = FirebaseAuth.getInstance();
        
        userEmail = getIntent().getStringExtra("USER_EMAIL");

        Toolbar toolbar = findViewById(R.id.dashboardToolbar);
        setSupportActionBar(toolbar);

        // Display the back button on the toolbar
        if (getSupportActionBar() != null) {
            getSupportActionBar().setDisplayHomeAsUpEnabled(true);
            getSupportActionBar().setDisplayShowHomeEnabled(true);
        }
        
        // Handle Toolbar Back Arrow to go to Login Page
        toolbar.setNavigationOnClickListener(v -> {
            startActivity(new Intent(this, LoginActivity.class));
            finish();
        });

        drawerLayout = findViewById(R.id.drawer_layout);
        NavigationView navigationView = findViewById(R.id.nav_view);
        navigationView.setNavigationItemSelectedListener(this);

        ActionBarDrawerToggle toggle = new ActionBarDrawerToggle(this, drawerLayout, toolbar,
                R.string.navigation_drawer_open, R.string.navigation_drawer_close);
        drawerLayout.addDrawerListener(toggle);
        toggle.syncState();

        // Fix: Ensure toggle doesn't override the manual back navigation
        toggle.setToolbarNavigationClickListener(v -> {
            startActivity(new Intent(this, LoginActivity.class));
            finish();
        });

        tvActiveOrders = findViewById(R.id.tvActiveOrders);
        tvStockItems = findViewById(R.id.tvStockItems);

        // Fetch User details from Firestore
        if (mAuth.getCurrentUser() != null) {
            String userId = mAuth.getCurrentUser().getUid();
            db.collection("users").document(userId).get()
                    .addOnSuccessListener(documentSnapshot -> {
                        if (documentSnapshot.exists()) {
                            currentUser = new User(
                                    documentSnapshot.getString("name"),
                                    documentSnapshot.getString("email"),
                                    documentSnapshot.getString("mobile"),
                                    documentSnapshot.getString("address")
                            );
                            updateUIWithUserDetails(navigationView);
                        }
                    });
        }

        View profileCircle = findViewById(R.id.cardProfileCircle);
        if (profileCircle != null) {
            profileCircle.setOnClickListener(v -> openProfile());
        }

        // Initialize and display orders from Firestore
        RecyclerView recyclerView = findViewById(R.id.recentOrdersRecyclerView);
        if (recyclerView != null) {
            recyclerView.setLayoutManager(new LinearLayoutManager(this));
            orderList = new ArrayList<>();
            adapter = new RecentOrderAdapter(orderList);
            recyclerView.setAdapter(adapter);
            setupRealtimeOrderUpdates();
        }

        findViewById(R.id.cardViewMedicines).setOnClickListener(v -> {
            startActivity(new Intent(UserDashboardActivity.this, MedicineExplorerActivity.class));
        });
        
        findViewById(R.id.cardOrderMedicine).setOnClickListener(v -> {
            Intent intent = new Intent(UserDashboardActivity.this, OrderActivity.class);
            intent.putExtra("USER_EMAIL", userEmail); 
            startActivity(intent);
        });

        findViewById(R.id.cardFeedback).setOnClickListener(v -> {
            startActivity(new Intent(UserDashboardActivity.this, FeedbackActivity.class));
        });

        // Dashboard Logout Card
        findViewById(R.id.cardLogout).setOnClickListener(v -> performLogout());

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (drawerLayout.isDrawerOpen(GravityCompat.START)) {
                    drawerLayout.closeDrawer(GravityCompat.START);
                } else {
                    startActivity(new Intent(UserDashboardActivity.this, LoginActivity.class));
                    finish();
                }
            }
        });

        // Fetch Medicine count from Firestore
        db.collection("medicines").get()
                .addOnSuccessListener(queryDocumentSnapshots -> {
                    if (tvStockItems != null) {
                        tvStockItems.setText(queryDocumentSnapshots.size() + " Stock Items");
                    }
                });
    }

    private void updateUIWithUserDetails(NavigationView navigationView) {
        TextView welcomeText = findViewById(R.id.welcomeText);
        if (currentUser != null && welcomeText != null) {
            String fullName = currentUser.getName();
            String firstName = fullName.split(" ")[0]; 
            welcomeText.setText("Welcome, " + firstName + "!");
            
            View headerView = navigationView.getHeaderView(0);
            if (headerView != null) {
                TextView userEmailHeader = headerView.findViewById(R.id.userEmailHeader);
                if (userEmailHeader != null) {
                    userEmailHeader.setText(currentUser.getEmail());
                }
            }
        }
    }

    private void setupRealtimeOrderUpdates() {
        if (userEmail == null) return;

        db.collection("orders")
                .whereEqualTo("user_email", userEmail)
                .orderBy("timestamp", Query.Direction.DESCENDING)
                .addSnapshotListener((value, error) -> {
                    if (value != null) {
                        orderList.clear();
                        int activeCount = 0;
                        for (com.google.firebase.firestore.DocumentSnapshot doc : value) {
                            String status = doc.getString("status");
                            if ("Pending".equalsIgnoreCase(status)) {
                                activeCount++;
                            }
                            orderList.add(new Order(
                                    doc.getString("medicine_name"),
                                    doc.getString("quantity"),
                                    status,
                                    doc.getString("date")
                            ));
                        }
                        adapter.notifyDataSetChanged();
                        if (tvActiveOrders != null) {
                            tvActiveOrders.setText(activeCount + " Active Orders");
                        }
                    }
                });
    }

    private void openProfile() {
        if (currentUser != null) {
            Intent intent = new Intent(this, ProfileActivity.class);
            intent.putExtra("USER_OBJECT", currentUser);
            startActivity(intent);
        }
    }

    private void performLogout() {
        mAuth.signOut();
        Toast.makeText(this, "Logged out successfully", Toast.LENGTH_SHORT).show();
        Intent intent = new Intent(UserDashboardActivity.this, HomeActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        startActivity(intent);
        finish();
    }

    @Override
    public boolean onNavigationItemSelected(@NonNull MenuItem item) {
        int id = item.getItemId();
        if (id == R.id.nav_medicines) {
            startActivity(new Intent(this, MedicineExplorerActivity.class));
        } else if (id == R.id.nav_profile) {
            openProfile();
        } else if (id == R.id.nav_order) {
            startActivity(new Intent(this, OrderActivity.class).putExtra("USER_EMAIL", userEmail));
        } else if (id == R.id.nav_logout) {
            performLogout();
        }
        drawerLayout.closeDrawer(GravityCompat.START);
        return true;
    }
}
