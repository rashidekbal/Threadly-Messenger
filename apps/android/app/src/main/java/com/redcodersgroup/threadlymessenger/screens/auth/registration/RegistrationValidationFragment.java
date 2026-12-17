package com.redcodersgroup.threadlymessenger.screens.auth.registration;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;

import com.redcodersgroup.threadlymessenger.databinding.FragmentRegistrationValidationBinding;

public class RegistrationValidationFragment extends Fragment {
    FragmentRegistrationValidationBinding binding;
    @Override
    public void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
    }

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        binding= FragmentRegistrationValidationBinding.inflate(inflater,container,false);
        return binding.getRoot();
    }
}
