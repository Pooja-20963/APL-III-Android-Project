package com.example.pharmaandroidapplication;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.RatingBar;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import java.util.List;

public class FeedbackAdapter extends RecyclerView.Adapter<FeedbackAdapter.FeedbackViewHolder> {

    private List<Feedback> feedbackList;

    public FeedbackAdapter(List<Feedback> feedbackList) {
        this.feedbackList = feedbackList;
    }

    @NonNull
    @Override
    public FeedbackViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_feedback, parent, false);
        return new FeedbackViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull FeedbackViewHolder holder, int position) {
        Feedback feedback = feedbackList.get(position);
        holder.tvName.setText(feedback.getName());
        holder.tvEmail.setText(feedback.getEmail());
        holder.tvMessage.setText(feedback.getMessage());
        holder.ratingBar.setRating(feedback.getRating());
        holder.tvDate.setText(feedback.getDate() != null ? feedback.getDate() : "");
    }

    @Override
    public int getItemCount() {
        return feedbackList.size();
    }

    static class FeedbackViewHolder extends RecyclerView.ViewHolder {
        TextView tvName, tvEmail, tvMessage, tvDate;
        RatingBar ratingBar;

        public FeedbackViewHolder(@NonNull View itemView) {
            super(itemView);
            tvName = itemView.findViewById(R.id.tvFeedbackItemName);
            tvEmail = itemView.findViewById(R.id.tvFeedbackItemEmail);
            tvMessage = itemView.findViewById(R.id.tvFeedbackItemMessage);
            tvDate = itemView.findViewById(R.id.tvFeedbackItemDate);
            ratingBar = itemView.findViewById(R.id.feedbackItemRating);
        }
    }
}
