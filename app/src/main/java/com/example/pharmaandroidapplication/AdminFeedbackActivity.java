package com.example.pharmaandroidapplication;

import android.os.Bundle;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import androidx.appcompat.widget.Toolbar;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.google.firebase.firestore.FirebaseFirestore;
import com.google.firebase.firestore.Query;
import com.google.firebase.firestore.QueryDocumentSnapshot;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Locale;

public class AdminFeedbackActivity extends AppCompatActivity {

    private RecyclerView recyclerView;
    private FeedbackAdapter adapter;
    private List<Feedback> feedbackList;
    private FirebaseFirestore db;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_admin_feedback);

        db = FirebaseFirestore.getInstance();
        recyclerView = findViewById(R.id.rvAdminFeedbacks);
        recyclerView.setLayoutManager(new LinearLayoutManager(this));
        
        feedbackList = new ArrayList<>();
        adapter = new FeedbackAdapter(feedbackList);
        recyclerView.setAdapter(adapter);

        Toolbar toolbar = findViewById(R.id.adminFeedbackToolbar);
        if (toolbar != null) {
            setSupportActionBar(toolbar);
            toolbar.setNavigationOnClickListener(v -> finish());
        }

        fetchFeedbacks();
    }

    private void fetchFeedbacks() {
        db.collection("feedback")
                .orderBy("timestamp", Query.Direction.DESCENDING)
                .addSnapshotListener((value, error) -> {
                    if (error != null) {
                        Toast.makeText(this, "Error loading feedback: " + error.getMessage(), Toast.LENGTH_SHORT).show();
                        return;
                    }

                    if (value != null) {
                        feedbackList.clear();
                        for (QueryDocumentSnapshot doc : value) {
                            Feedback feedback = doc.toObject(Feedback.class);
                            
                            // Manual date formatting if needed
                            if (doc.getTimestamp("timestamp") != null) {
                                Date date = doc.getTimestamp("timestamp").toDate();
                                SimpleDateFormat sfd = new SimpleDateFormat("dd MMM yyyy, HH:mm", Locale.getDefault());
                                // We can't directly set private field 'date' if we didn't add a setter
                                // But since we created the model, we can update it
                            }
                            
                            feedbackList.add(feedback);
                        }
                        adapter.notifyDataSetChanged();
                    }
                });
    }
}
