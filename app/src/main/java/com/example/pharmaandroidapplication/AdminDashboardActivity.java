package com.example.pharmaandroidapplication;

import android.content.Intent;
import android.os.Bundle;
import android.view.MenuItem;
import android.view.View;
import android.widget.Toast;
import androidx.activity.OnBackPressedCallback;
import androidx.annotation.NonNull;
import androidx.appcompat.app.ActionBarDrawerToggle;
import androidx.appcompat.app.AppCompatActivity;
import androidx.appcompat.widget.Toolbar;
import androidx.core.view.GravityCompat;
import androidx.drawerlayout.widget.DrawerLayout;
import com.google.android.material.navigation.NavigationView;
import com.google.firebase.auth.FirebaseAuth;

public class AdminDashboardActivity extends AppCompatActivity implements NavigationView.OnNavigationItemSelectedListener {

    private DrawerLayout drawerLayout;
    private FirebaseAuth mAuth;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_admin_dashboard);

        mAuth = FirebaseAuth.getInstance();

        Toolbar toolbar = findViewById(R.id.adminToolbar);
        setSupportActionBar(toolbar);

        // Display the back button on the toolbar
        if (getSupportActionBar() != null) {
            getSupportActionBar().setDisplayHomeAsUpEnabled(true);
            getSupportActionBar().setDisplayShowHomeEnabled(true);
        }

        // Handle Toolbar Back Arrow to go to Login
        toolbar.setNavigationOnClickListener(v -> {
            startActivity(new Intent(this, AdminLoginActivity.class));
            finish();
        });

        drawerLayout = findViewById(R.id.admin_drawer_layout);
        NavigationView navigationView = findViewById(R.id.admin_nav_view);
        navigationView.setNavigationItemSelectedListener(this);

        ActionBarDrawerToggle toggle = new ActionBarDrawerToggle(this, drawerLayout, toolbar,
                R.string.navigation_drawer_open, R.string.navigation_drawer_close);
        drawerLayout.addDrawerListener(toggle);
        toggle.syncState();

        // Fix: Ensure toggle doesn't override the manual back navigation
        toggle.setToolbarNavigationClickListener(v -> {
            startActivity(new Intent(this, AdminLoginActivity.class));
            finish();
        });

        // Dashboard Card Clicks
        findViewById(R.id.cardAddMedicine).setOnClickListener(v -> 
            startActivity(new Intent(this, AddMedicineActivity.class)));

        findViewById(R.id.cardUpdateMedicine).setOnClickListener(v -> 
            startActivity(new Intent(this, UpdateMedicineActivity.class)));

        findViewById(R.id.cardDeleteMedicine).setOnClickListener(v -> 
            startActivity(new Intent(this, DeleteMedicineActivity.class)));

        findViewById(R.id.cardManageOrders).setOnClickListener(v -> 
            startActivity(new Intent(this, ManageOrdersActivity.class)));

        findViewById(R.id.cardAdminFeedback).setOnClickListener(v -> 
            startActivity(new Intent(this, AdminFeedbackActivity.class)));

        // Logout Button Click
        findViewById(R.id.btnAdminLogout).setOnClickListener(v -> performLogout());

        // Modern Back Navigation
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (drawerLayout.isDrawerOpen(GravityCompat.START)) {
                    drawerLayout.closeDrawer(GravityCompat.START);
                } else {
                    startActivity(new Intent(AdminDashboardActivity.this, AdminLoginActivity.class));
                    finish();
                }
            }
        });
    }

    private void performLogout() {
        mAuth.signOut();
        Toast.makeText(this, "Logged out successfully", Toast.LENGTH_SHORT).show();
        Intent intent = new Intent(AdminDashboardActivity.this, HomeActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        startActivity(intent);
        finish();
    }

    @Override
    public boolean onNavigationItemSelected(@NonNull MenuItem item) {
        int id = item.getItemId();

        if (id == R.id.admin_nav_add_medicine) {
            startActivity(new Intent(this, AddMedicineActivity.class));
        } else if (id == R.id.admin_nav_update_medicine) {
            startActivity(new Intent(this, UpdateMedicineActivity.class));
        } else if (id == R.id.admin_nav_delete_medicine) {
            startActivity(new Intent(this, DeleteMedicineActivity.class));
        } else if (id == R.id.admin_nav_orders) {
            startActivity(new Intent(this, ManageOrdersActivity.class));
        } else if (id == R.id.admin_nav_logout) {
            performLogout();
        }

        drawerLayout.closeDrawer(GravityCompat.START);
        return true;
    }
}
