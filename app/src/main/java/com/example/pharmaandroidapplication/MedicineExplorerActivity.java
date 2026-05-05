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
import com.google.firebase.firestore.QueryDocumentSnapshot;
import java.util.ArrayList;
import java.util.List;

public class MedicineExplorerActivity extends AppCompatActivity {

    private RecyclerView recyclerView;
    private MedicineAdapter adapter;
    private FirebaseFirestore db;
    private EditText etSearch;
    private List<Medicine> allMedicines;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_medicine_explorer);

        db = FirebaseFirestore.getInstance();
        recyclerView = findViewById(R.id.rvMedicines);
        etSearch = findViewById(R.id.etSearchMedicine);

        Toolbar toolbar = findViewById(R.id.explorerToolbar);
        if (toolbar != null) {
            setSupportActionBar(toolbar);
            toolbar.setNavigationOnClickListener(v -> finish());
        }

        // Setup RecyclerView
        recyclerView.setLayoutManager(new LinearLayoutManager(this));
        allMedicines = new ArrayList<>();
        adapter = new MedicineAdapter(allMedicines);
        recyclerView.setAdapter(adapter);

        fetchMedicinesFromFirestore();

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

    private void fetchMedicinesFromFirestore() {
        db.collection("medicines")
                .get()
                .addOnSuccessListener(queryDocumentSnapshots -> {
                    allMedicines.clear();
                    for (QueryDocumentSnapshot doc : queryDocumentSnapshots) {
                        Medicine med = new Medicine(
                                doc.getString("med_id"),
                                doc.getString("drug_name"),
                                doc.getString("drug_class"),
                                doc.getString("used_for"),
                                doc.getString("dose"),
                                doc.getString("form"),
                                doc.getDouble("price") != null ? doc.getDouble("price") : 0.0,
                                doc.getString("side_effects")
                        );
                        allMedicines.add(med);
                    }
                    adapter.updateList(new ArrayList<>(allMedicines));
                })
                .addOnFailureListener(e -> {
                    Toast.makeText(this, "Error loading medicines: " + e.getMessage(), Toast.LENGTH_SHORT).show();
                });
    }

    private void filter(String query) {
        List<Medicine> filteredList = new ArrayList<>();
        for (Medicine med : allMedicines) {
            if ((med.getDrugName() != null && med.getDrugName().toLowerCase().contains(query.toLowerCase())) || 
                (med.getDrugClass() != null && med.getDrugClass().toLowerCase().contains(query.toLowerCase()))) {
                filteredList.add(med);
            }
        }
        adapter.updateList(filteredList);
    }
}
