package com.example.pharmaandroidapplication;

import android.content.Intent;
import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.widget.Button;
import android.widget.TextView;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.material.bottomnavigation.BottomNavigationView;

public class HomeActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_home);

        // Bottom Navigation - Home | Contact | Login
        BottomNavigationView bottomNav = findViewById(R.id.bottomNavHome);
        if (bottomNav != null) {
            bottomNav.setOnItemSelectedListener(item -> {
                int id = item.getItemId();
                if (id == R.id.nav_home) {
                    return true;
                } else if (id == R.id.nav_contact) {
                    startActivity(new Intent(this, ContactActivity.class));
                    return true;
                } else if (id == R.id.nav_login) {
                    showCustomLoginDialog();
                    return true;
                }
                return false;
            });
        }
    }

    private void showCustomLoginDialog() {
        AlertDialog.Builder builder = new AlertDialog.Builder(this);
        LayoutInflater inflater = getLayoutInflater();
        View dialogView = inflater.inflate(R.layout.dialog_login_selection, null);
        builder.setView(dialogView);

        AlertDialog dialog = builder.create();
        if (dialog.getWindow() != null) {
            dialog.getWindow().setBackgroundDrawableResource(android.R.color.transparent);
        }

        Button btnAdmin = dialogView.findViewById(R.id.btnAdminLogin);
        Button btnUser = dialogView.findViewById(R.id.btnUserLogin);
        TextView closeBtn = dialogView.findViewById(R.id.closeDialog);

        if (btnAdmin != null) {
            btnAdmin.setOnClickListener(v -> {
                dialog.dismiss();
                startActivity(new Intent(HomeActivity.this, AdminLoginActivity.class));
            });
        }

        if (btnUser != null) {
            btnUser.setOnClickListener(v -> {
                dialog.dismiss();
                startActivity(new Intent(HomeActivity.this, LoginActivity.class));
            });
        }

        if (closeBtn != null) {
            closeBtn.setOnClickListener(v -> dialog.dismiss());
        }

        dialog.show();
    }
}