package com.example.pharmaandroidapplication;

import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;
import android.util.Log;
import java.util.ArrayList;
import java.util.List;

public class DatabaseHelper extends SQLiteOpenHelper {

    private static final String DATABASE_NAME = "PharmaPulse.db";
    private static final int DATABASE_VERSION = 4; // Version 4 for added columns

    private static final String COLUMN_ID = "id";

    // Users Table
    public static final String TABLE_USERS = "users";
    public static final String COLUMN_NAME = "name";
    public static final String COLUMN_EMAIL = "email";
    public static final String COLUMN_PASSWORD = "password";
    public static final String COLUMN_MOBILE = "mobile";
    public static final String COLUMN_ADDRESS = "address";

    // Orders Table
    public static final String TABLE_ORDERS = "orders";
    public static final String COLUMN_ORDER_USER_EMAIL = "user_email";
    public static final String COLUMN_ORDER_MED_NAME = "medicine_name";
    public static final String COLUMN_ORDER_QTY = "quantity";
    public static final String COLUMN_ORDER_STATUS = "status";
    public static final String COLUMN_ORDER_DATE = "date";

    // Medicines Table (Inventory)
    public static final String TABLE_MEDICINES = "medicines";
    public static final String COLUMN_MED_ID = "med_id"; 
    public static final String COLUMN_DRUG_NAME = "drug_name";
    public static final String COLUMN_DRUG_CLASS = "drug_class";
    public static final String COLUMN_DOSE = "dose";
    public static final String COLUMN_FORM = "form";
    public static final String COLUMN_PRICE = "price";
    public static final String COLUMN_USED_FOR = "used_for";
    public static final String COLUMN_SIDE_EFFECTS = "side_effects";

    public DatabaseHelper(Context context) {
        super(context, DATABASE_NAME, null, DATABASE_VERSION);
    }

    @Override
    public void onCreate(SQLiteDatabase db) {
        String CREATE_USERS_TABLE = "CREATE TABLE " + TABLE_USERS + "("
                + COLUMN_ID + " INTEGER PRIMARY KEY AUTOINCREMENT, "
                + COLUMN_NAME + " TEXT, "
                + COLUMN_EMAIL + " TEXT UNIQUE, "
                + COLUMN_PASSWORD + " TEXT, "
                + COLUMN_MOBILE + " TEXT, "
                + COLUMN_ADDRESS + " TEXT)";
        db.execSQL(CREATE_USERS_TABLE);

        String CREATE_ORDERS_TABLE = "CREATE TABLE " + TABLE_ORDERS + "("
                + COLUMN_ID + " INTEGER PRIMARY KEY AUTOINCREMENT, "
                + COLUMN_ORDER_USER_EMAIL + " TEXT, "
                + COLUMN_ORDER_MED_NAME + " TEXT, "
                + COLUMN_ORDER_QTY + " TEXT, "
                + COLUMN_ORDER_STATUS + " TEXT, "
                + COLUMN_ORDER_DATE + " TEXT)";
        db.execSQL(CREATE_ORDERS_TABLE);

        String CREATE_MEDICINES_TABLE = "CREATE TABLE " + TABLE_MEDICINES + "("
                + COLUMN_ID + " INTEGER PRIMARY KEY AUTOINCREMENT, "
                + COLUMN_MED_ID + " TEXT, "
                + COLUMN_DRUG_NAME + " TEXT, "
                + COLUMN_DRUG_CLASS + " TEXT, "
                + COLUMN_DOSE + " TEXT, "
                + COLUMN_FORM + " TEXT, "
                + COLUMN_PRICE + " REAL, "
                + COLUMN_USED_FOR + " TEXT, "
                + COLUMN_SIDE_EFFECTS + " TEXT)";
        db.execSQL(CREATE_MEDICINES_TABLE);
        
        prePopulateMedicines(db);
    }

    @Override
    public void onUpgrade(SQLiteDatabase db, int oldVersion, int newVersion) {
        if (oldVersion < 2) {
            db.execSQL("CREATE TABLE " + TABLE_ORDERS + "(id INTEGER PRIMARY KEY AUTOINCREMENT, " + COLUMN_ORDER_USER_EMAIL + " TEXT, " + COLUMN_ORDER_MED_NAME + " TEXT, " + COLUMN_ORDER_QTY + " TEXT, " + COLUMN_ORDER_STATUS + " TEXT, " + COLUMN_ORDER_DATE + " TEXT)");
        }
        if (oldVersion < 3) {
            db.execSQL("CREATE TABLE " + TABLE_MEDICINES + "("
                    + COLUMN_ID + " INTEGER PRIMARY KEY AUTOINCREMENT, "
                    + COLUMN_MED_ID + " TEXT, "
                    + COLUMN_DRUG_NAME + " TEXT, "
                    + COLUMN_DRUG_CLASS + " TEXT, "
                    + COLUMN_DOSE + " TEXT, "
                    + COLUMN_PRICE + " REAL, "
                    + COLUMN_USED_FOR + " TEXT)");
        }
        if (oldVersion < 4) {
            db.execSQL("ALTER TABLE " + TABLE_MEDICINES + " ADD COLUMN " + COLUMN_FORM + " TEXT");
            db.execSQL("ALTER TABLE " + TABLE_MEDICINES + " ADD COLUMN " + COLUMN_SIDE_EFFECTS + " TEXT");
            prePopulateMedicines(db);
        }
    }

    private void prePopulateMedicines(SQLiteDatabase db) {
        addMedicineData(db, "101", "Paracetamol", "Analgesic / Antipyretic", "500mg", "Tablet", 50.0, "Fever, headache, mild to moderate pain relief", "Nausea, allergic reactions, liver damage (rare)");
        addMedicineData(db, "102", "Amoxicillin", "Antibiotic (Penicillin group)", "250 mg", "Capsule", 100.0, "Treats bacterial infections such as ear, throat, urinary tract, and respiratory infections.", "Diarrhea, nausea, rash, allergic reactions");
        addMedicineData(db, "103", "Cetirizine", "Antihistamine", "10mg", "Tablet", 15.0, "Allergy relief, sneezing, itching", "Drowsiness, dry mouth");
        addMedicineData(db, "104", "Metformin", "Antidiabetic (Biguanide)", "500mg", "Tablet", 40.0, "Type 2 Diabetes Mellitus", "Nausea, stomach upset");
        addMedicineData(db, "105", "Pantoprazole", "Proton Pump Inhibitor (PPI)", "40mg", "Tablet", 30.0, "Acidity, gastric ulcers, GERD", "Headache, diarrhea, gas");
        addMedicineData(db, "106", "Ibuprofen", "NSAID (Nonsteroidal Anti-Inflammatory Drug)", "400mg", "Tablet", 20.0, "Pain, inflammation, fever", "Stomach pain, dizziness");
        addMedicineData(db, "107", "Azithromycin", "Macrolide Antibiotic", "500mg", "Tablet", 75.0, "Throat, respiratory and ear infections", "Diarrhea, nausea, abdominal pain");
        addMedicineData(db, "108", "Dolo 650", "Analgesic / Antipyretic", "650mg", "Tablet", 28.0, "Fever, headache, body pain", "Mild nausea, allergic reaction (rare)");
        addMedicineData(db, "109", "ORS Solution", "Electrolyte Rehydration", "200ml", "Syrup", 35.0, "Dehydration due to diarrhea or vomiting", "None (if used properly)");
        addMedicineData(db, "110", "Betadine Ointment", "Antiseptic (Povidone-iodine)", "15g", "Ointment", 45.0, "Wound disinfection, minor burns and cuts", "Skin irritation (rare)");
        addMedicineData(db, "111", "Losartan", "Angiotensin II Receptor Blocker (ARB)", "50 mg", "Tablet", 55.0, "High blood pressure, kidney protection in diabetes", "Dizziness, back pain, nasal congestion");
        addMedicineData(db, "112", "Biphasic Isophane", "Monocomponent Bio Synthetic", "50 mg", "Injection", 300.0, "Diabetic Patient", "Kidney Failure, rash");
    }

    private void addMedicineData(SQLiteDatabase db, String medId, String name, String cls, String dose, String form, double price, String usedFor, String sideEffects) {
        ContentValues v = new ContentValues();
        v.put(COLUMN_MED_ID, medId);
        v.put(COLUMN_DRUG_NAME, name);
        v.put(COLUMN_DRUG_CLASS, cls);
        v.put(COLUMN_DOSE, dose);
        v.put(COLUMN_FORM, form);
        v.put(COLUMN_PRICE, price);
        v.put(COLUMN_USED_FOR, usedFor);
        v.put(COLUMN_SIDE_EFFECTS, sideEffects);
        db.insert(TABLE_MEDICINES, null, v);
    }

    // --- USER METHODS ---
    public boolean addUser(String name, String email, String password, String mobile, String address) {
        SQLiteDatabase db = this.getWritableDatabase();
        ContentValues v = new ContentValues();
        v.put(COLUMN_NAME, name);
        v.put(COLUMN_EMAIL, email);
        v.put(COLUMN_PASSWORD, password);
        v.put(COLUMN_MOBILE, mobile);
        v.put(COLUMN_ADDRESS, address);
        return db.insert(TABLE_USERS, null, v) != -1;
    }

    public boolean checkUser(String email, String password) {
        SQLiteDatabase db = this.getReadableDatabase();
        Cursor c = db.rawQuery("SELECT * FROM " + TABLE_USERS + " WHERE " + COLUMN_EMAIL + "=? AND " + COLUMN_PASSWORD + "=?", new String[]{email, password});
        boolean exists = c.getCount() > 0;
        c.close();
        return exists;
    }

    public User getUserDetails(String email) {
        SQLiteDatabase db = this.getReadableDatabase();
        Cursor c = db.rawQuery("SELECT * FROM " + TABLE_USERS + " WHERE " + COLUMN_EMAIL + "=?", new String[]{email});
        if (c.moveToFirst()) {
            User u = new User(
                    c.getString(c.getColumnIndexOrThrow(COLUMN_NAME)),
                    c.getString(c.getColumnIndexOrThrow(COLUMN_EMAIL)),
                    c.getString(c.getColumnIndexOrThrow(COLUMN_MOBILE)),
                    c.getString(c.getColumnIndexOrThrow(COLUMN_ADDRESS))
            );
            c.close();
            return u;
        }
        c.close();
        return null;
    }

    public boolean deleteUser(int id) {
        SQLiteDatabase db = this.getWritableDatabase();
        return db.delete(TABLE_USERS, COLUMN_ID + "=?", new String[]{String.valueOf(id)}) > 0;
    }

    // --- ORDER METHODS ---
    public boolean addOrder(String email, String medName, String qty, String date) {
        SQLiteDatabase db = this.getWritableDatabase();
        ContentValues v = new ContentValues();
        v.put(COLUMN_ORDER_USER_EMAIL, email);
        v.put(COLUMN_ORDER_MED_NAME, medName);
        v.put(COLUMN_ORDER_QTY, qty);
        v.put(COLUMN_ORDER_STATUS, "Pending");
        v.put(COLUMN_ORDER_DATE, date);
        return db.insert(TABLE_ORDERS, null, v) != -1;
    }

    public List<Order> getAllOrders(String email) {
        List<Order> list = new ArrayList<>();
        SQLiteDatabase db = this.getReadableDatabase();
        Cursor c = db.rawQuery("SELECT * FROM " + TABLE_ORDERS + " WHERE " + COLUMN_ORDER_USER_EMAIL + "=? ORDER BY " + COLUMN_ID + " DESC", new String[]{email});
        if (c.moveToFirst()) {
            do {
                list.add(new Order(
                        c.getString(c.getColumnIndexOrThrow(COLUMN_ORDER_MED_NAME)),
                        c.getString(c.getColumnIndexOrThrow(COLUMN_ORDER_QTY)),
                        c.getString(c.getColumnIndexOrThrow(COLUMN_ORDER_STATUS)),
                        c.getString(c.getColumnIndexOrThrow(COLUMN_ORDER_DATE))
                ));
            } while (c.moveToNext());
        }
        c.close();
        return list;
    }

    public List<Order> getAllOrdersForAdmin() {
        List<Order> list = new ArrayList<>();
        SQLiteDatabase db = this.getReadableDatabase();
        String query = "SELECT o." + COLUMN_ID + ", u." + COLUMN_NAME + ", u." + COLUMN_MOBILE + ", u." + COLUMN_ADDRESS + ", " +
                       "o." + COLUMN_ORDER_MED_NAME + ", o." + COLUMN_ORDER_QTY + ", o." + COLUMN_ORDER_DATE + ", o." + COLUMN_ORDER_STATUS + " " +
                       "FROM " + TABLE_ORDERS + " o JOIN " + TABLE_USERS + " u ON o." + COLUMN_ORDER_USER_EMAIL + " = u." + COLUMN_EMAIL + " " +
                       "ORDER BY o." + COLUMN_ID + " DESC";
        
        Cursor c = db.rawQuery(query, null);
        if (c.moveToFirst()) {
            do {
                list.add(new Order(
                        c.getInt(0),
                        c.getString(1),
                        c.getString(2),
                        c.getString(3),
                        c.getString(4),
                        c.getString(5),
                        c.getString(6),
                        c.getString(7)
                ));
            } while (c.moveToNext());
        }
        c.close();
        return list;
    }

    public boolean updateOrderStatus(int orderId, String status) {
        SQLiteDatabase db = this.getWritableDatabase();
        ContentValues v = new ContentValues();
        v.put(COLUMN_ORDER_STATUS, status);
        return db.update(TABLE_ORDERS, v, COLUMN_ID + "=?", new String[]{String.valueOf(orderId)}) > 0;
    }

    // --- MEDICINE METHODS (Inventory) ---
    public boolean addMedicine(String medId, String name, String cls, String dose, String form, double price, String usedFor, String sideEffects) {
        SQLiteDatabase db = this.getWritableDatabase();
        ContentValues v = new ContentValues();
        v.put(COLUMN_MED_ID, medId);
        v.put(COLUMN_DRUG_NAME, name);
        v.put(COLUMN_DRUG_CLASS, cls);
        v.put(COLUMN_DOSE, dose);
        v.put(COLUMN_FORM, form);
        v.put(COLUMN_PRICE, price);
        v.put(COLUMN_USED_FOR, usedFor);
        v.put(COLUMN_SIDE_EFFECTS, sideEffects);
        return db.insert(TABLE_MEDICINES, null, v) != -1;
    }

    public boolean updateMedicine(String medId, String field, String newValue) {
        SQLiteDatabase db = this.getWritableDatabase();
        ContentValues v = new ContentValues();
        
        String dbColumn = field.toLowerCase().contains("price") ? COLUMN_PRICE : 
                          field.toLowerCase().contains("dose") ? COLUMN_DOSE : 
                          field.toLowerCase().contains("name") ? COLUMN_DRUG_NAME : 
                          field.toLowerCase().contains("class") ? COLUMN_DRUG_CLASS : 
                          field.toLowerCase().contains("form") ? COLUMN_FORM :
                          field.toLowerCase().contains("side") ? COLUMN_SIDE_EFFECTS : field;

        v.put(dbColumn, newValue);
        return db.update(TABLE_MEDICINES, v, COLUMN_MED_ID + "=?", new String[]{medId}) > 0;
    }

    public boolean deleteMedicine(String medId) {
        SQLiteDatabase db = this.getWritableDatabase();
        return db.delete(TABLE_MEDICINES, COLUMN_MED_ID + "=?", new String[]{medId}) > 0;
    }

    public List<Medicine> getAllMedicines() {
        List<Medicine> list = new ArrayList<>();
        SQLiteDatabase db = this.getReadableDatabase();
        Cursor c = db.rawQuery("SELECT * FROM " + TABLE_MEDICINES, null);
        if (c.moveToFirst()) {
            do {
                list.add(new Medicine(
                        c.getString(c.getColumnIndexOrThrow(COLUMN_MED_ID)),
                        c.getString(c.getColumnIndexOrThrow(COLUMN_DRUG_NAME)),
                        c.getString(c.getColumnIndexOrThrow(COLUMN_DRUG_CLASS)),
                        c.getString(c.getColumnIndexOrThrow(COLUMN_USED_FOR)),
                        c.getString(c.getColumnIndexOrThrow(COLUMN_DOSE)),
                        c.getString(c.getColumnIndexOrThrow(COLUMN_FORM)),
                        c.getDouble(c.getColumnIndexOrThrow(COLUMN_PRICE)),
                        c.getString(c.getColumnIndexOrThrow(COLUMN_SIDE_EFFECTS))
                ));
            } while (c.moveToNext());
        }
        c.close();
        return list;
    }

    public int getMedicineCount() {
        SQLiteDatabase db = this.getReadableDatabase();
        Cursor c = db.rawQuery("SELECT count(*) FROM " + TABLE_MEDICINES, null);
        c.moveToFirst();
        int count = c.getInt(0);
        c.close();
        return count;
    }

    public void logAllUsers() {
        SQLiteDatabase db = this.getReadableDatabase();
        Cursor cursor = db.rawQuery("SELECT * FROM " + TABLE_USERS, null);
        if (cursor.moveToFirst()) {
            do {
                String data = "ID: " + cursor.getString(0) +
                             " | Name: " + cursor.getString(1) +
                             " | Email: " + cursor.getString(2) +
                             " | Mobile: " + cursor.getString(4);
                Log.d("DATABASE_CONTENT", data);
            } while (cursor.moveToNext());
        } else {
            Log.d("DATABASE_CONTENT", "No users found in database.");
        }
        cursor.close();
    }
}
