package com.example.pharmaandroidapplication;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;
import android.widget.Toast;
import androidx.annotation.NonNull;
import androidx.appcompat.app.AlertDialog;
import androidx.recyclerview.widget.RecyclerView;
import java.util.List;

public class RecentOrderAdapter extends RecyclerView.Adapter<RecentOrderAdapter.OrderViewHolder> {

    private List<Order> orderList;

    public RecentOrderAdapter(List<Order> orderList) {
        this.orderList = orderList;
    }

    @NonNull
    @Override
    public OrderViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_recent_order, parent, false);
        return new OrderViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull OrderViewHolder holder, int position) {
        Order order = orderList.get(position);
        holder.tvMedicineName.setText(order.getMedicineName());
        holder.tvDetails.setText("Qty: " + order.getQuantity() + " | " + order.getDate());
        holder.tvStatus.setText(order.getStatus());
        
        // Dynamic status styling
        if (order.getStatus().equalsIgnoreCase("Accepted")) {
            holder.tvStatus.setTextColor(0xFF28A745); // Green
        } else if (order.getStatus().equalsIgnoreCase("Pending")) {
            holder.tvStatus.setTextColor(0xFF856404); // Yellow/Brown
        } else {
            holder.tvStatus.setTextColor(0xFFDC3545); // Red
        }

        // Click listener to view order details
        holder.itemView.setOnClickListener(v -> {
            showOrderDetailsDialog(v.getContext(), order);
        });
    }

    private void showOrderDetailsDialog(android.content.Context context, Order order) {
        AlertDialog.Builder builder = new AlertDialog.Builder(context);
        builder.setTitle("Order Details");
        builder.setMessage("Medicine: " + order.getMedicineName() + 
                           "\nQuantity: " + order.getQuantity() + 
                           "\nDate: " + order.getDate() + 
                           "\nStatus: " + order.getStatus());
        builder.setPositiveButton("OK", null);
        builder.show();
    }

    @Override
    public int getItemCount() {
        return orderList.size();
    }

    static class OrderViewHolder extends RecyclerView.ViewHolder {
        TextView tvMedicineName, tvDetails, tvStatus;

        public OrderViewHolder(@NonNull View itemView) {
            super(itemView);
            tvMedicineName = itemView.findViewById(R.id.tvOrderMedicineName);
            tvDetails = itemView.findViewById(R.id.tvOrderDetails);
            tvStatus = itemView.findViewById(R.id.tvOrderStatus);
        }
    }
}
