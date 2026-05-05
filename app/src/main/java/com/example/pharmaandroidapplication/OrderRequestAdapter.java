package com.example.pharmaandroidapplication;

import android.graphics.Color;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import com.google.android.material.button.MaterialButton;
import java.util.List;

public class OrderRequestAdapter extends RecyclerView.Adapter<OrderRequestAdapter.OrderViewHolder> {

    private List<Order> orderList;
    private OnOrderActionListener listener;

    public interface OnOrderActionListener {
        void onAccept(Order order);
        void onDeny(Order order);
    }

    public OrderRequestAdapter(List<Order> orderList, OnOrderActionListener listener) {
        this.orderList = orderList;
        this.listener = listener;
    }

    public void updateList(List<Order> newList) {
        this.orderList = newList;
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public OrderViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_order_request, parent, false);
        return new OrderViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull OrderViewHolder holder, int position) {
        Order order = orderList.get(position);
        holder.tvCustomerName.setText(order.getUserName());
        holder.tvDate.setText("Ordered on: " + order.getDate());
        holder.tvMedName.setText(order.getMedicineName());
        holder.tvQuantity.setText("Quantity: " + order.getQuantity());
        holder.tvPhone.setText(order.getUserPhone());
        holder.tvAddress.setText(order.getUserAddress());
        holder.tvStatusBadge.setText(order.getStatus().toUpperCase());

        // Status Styling
        if (order.getStatus().equalsIgnoreCase("Pending")) {
            holder.tvStatusBadge.setTextColor(Color.parseColor("#F57C00"));
            holder.layoutActions.setVisibility(View.VISIBLE);
        } else if (order.getStatus().equalsIgnoreCase("Accepted")) {
            holder.tvStatusBadge.setTextColor(Color.parseColor("#28A745"));
            holder.layoutActions.setVisibility(View.GONE);
        } else {
            holder.tvStatusBadge.setTextColor(Color.parseColor("#DC3545"));
            holder.layoutActions.setVisibility(View.GONE);
        }

        holder.btnAccept.setOnClickListener(v -> listener.onAccept(order));
        holder.btnDeny.setOnClickListener(v -> listener.onDeny(order));
    }

    @Override
    public int getItemCount() {
        return orderList.size();
    }

    static class OrderViewHolder extends RecyclerView.ViewHolder {
        TextView tvCustomerName, tvDate, tvMedName, tvQuantity, tvPhone, tvAddress, tvStatusBadge;
        View layoutActions;
        MaterialButton btnAccept, btnDeny;

        public OrderViewHolder(@NonNull View itemView) {
            super(itemView);
            tvCustomerName = itemView.findViewById(R.id.tvOrderCustomerName);
            tvDate = itemView.findViewById(R.id.tvOrderDate);
            tvMedName = itemView.findViewById(R.id.tvOrderMedName);
            tvQuantity = itemView.findViewById(R.id.tvOrderQuantity);
            tvPhone = itemView.findViewById(R.id.tvOrderPhone);
            tvAddress = itemView.findViewById(R.id.tvOrderAddress);
            tvStatusBadge = itemView.findViewById(R.id.tvOrderStatusBadge);
            layoutActions = itemView.findViewById(R.id.layoutOrderActions);
            btnAccept = itemView.findViewById(R.id.btnAcceptOrder);
            btnDeny = itemView.findViewById(R.id.btnDenyOrder);
        }
    }
}
