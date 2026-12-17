package com.redcodersgroup.threadlymessenger.screens.auth.login;

import android.os.Bundle;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;

import androidx.activity.OnBackPressedCallback;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;

import com.redcodersgroup.threadlymessenger.R;
import com.redcodersgroup.threadlymessenger.databinding.FragmentLoginValidationBinding;

public class LoginValidatorFragment extends Fragment {
    private FragmentLoginValidationBinding binding;
    @Override
    public void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
    }

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        binding=FragmentLoginValidationBinding.inflate(inflater,container,false);
        setUpOtpFields();
        handleEvents();
        return binding.getRoot();

    }
    private void handleEvents(){
        binding.btnBack.setOnClickListener(v-> {
            requireActivity().getOnBackPressedDispatcher().onBackPressed();
        });
    }
    private void setUpOtpFields(){

        binding.field1.addTextChangedListener(new TextWatcher() {
            @Override
            public void afterTextChanged(Editable s) {

            }

            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {


            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                if(count>0)binding.field2.requestFocus();
            }
        });
        binding.field2.addTextChangedListener(new TextWatcher() {
            @Override
            public void afterTextChanged(Editable s) {

            }

            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {

            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                if(count>before)binding.field3.requestFocus();
                else binding.field1.requestFocus();

            }
        });
        binding.field3.addTextChangedListener(new TextWatcher() {
            @Override
            public void afterTextChanged(Editable s) {

            }

            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {

            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                if(count>before)binding.field4.requestFocus();
                else binding.field2.requestFocus();

            }
        });
        binding.field4.addTextChangedListener(new TextWatcher() {
            @Override
            public void afterTextChanged(Editable s) {

            }

            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {

            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                if(count>before)binding.field5.requestFocus();
                else binding.field3.requestFocus();

            }
        });
        binding.field5.addTextChangedListener(new TextWatcher() {
            @Override
            public void afterTextChanged(Editable s) {

            }

            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {

            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                if(count>before)binding.field6.requestFocus();
                else binding.field4.requestFocus();

            }
        });
        binding.field6.addTextChangedListener(new TextWatcher() {
            @Override
            public void afterTextChanged(Editable s) {

            }

            @Override
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {

            }

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                if(count<before)binding.field5.requestFocus();

            }
        });
    }
}
