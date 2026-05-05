package com.example.pharmaandroidapplication;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import java.util.List;

public class MedicineAdapter extends RecyclerView.Adapter<MedicineAdapter.MedicineViewHolder> {

    private List<Medicine> medicineList;

    public MedicineAdapter(List<Medicine> medicineList) {
        this.medicineList = medicineList;
    }

    public void updateList(List<Medicine> newList) {
        this.medicineList = newList;
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public MedicineViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_medicine, parent, false);
        return new MedicineViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull MedicineViewHolder holder, int position) {
        Medicine medicine = medicineList.get(position);
        holder.tvName.setText(medicine.getDrugName());
        holder.tvPrice.setText("₹" + medicine.getPrice());
        holder.tvClass.setText(medicine.getDrugClass());
        holder.tvDose.setText(medicine.getDose());
        holder.tvForm.setText(medicine.getDosageForm());
        holder.tvUsedFor.setText("Used for: " + medicine.getUsedFor());
        holder.tvSideEffects.setText("Side effects: " + medicine.getSideEffects());
    }

    @Override
    public int getItemCount() {
        return medicineList.size();
    }

    static class MedicineViewHolder extends RecyclerView.ViewHolder {
        TextView tvName, tvPrice, tvClass, tvDose, tvForm, tvUsedFor, tvSideEffects;

        public MedicineViewHolder(@NonNull View itemView) {
            super(itemView);
            tvName = itemView.findViewById(R.id.tvItemDrugName);
            tvPrice = itemView.findViewById(R.id.tvItemPrice);
            tvClass = itemView.findViewById(R.id.tvItemDrugClass);
            tvDose = itemView.findViewById(R.id.tvItemDose);
            tvForm = itemView.findViewById(R.id.tvItemForm);
            tvUsedFor = itemView.findViewById(R.id.tvItemUsedFor);
            tvSideEffects = itemView.findViewById(R.id.tvItemSideEffects);
        }
    }
}
