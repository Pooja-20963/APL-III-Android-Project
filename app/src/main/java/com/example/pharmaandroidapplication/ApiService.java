package com.example.pharmaandroidapplication;

import okhttp3.ResponseBody;
import retrofit2.Call;
import retrofit2.http.Body;
import retrofit2.http.POST;
import java.util.HashMap;

public interface ApiService {

    @POST("api/registration/register")
    Call<ResponseBody> registerUser(@Body HashMap<String, String> userData);

    @POST("api/login/login")
    Call<ResponseBody> loginUser(@Body HashMap<String, String> loginData);
}