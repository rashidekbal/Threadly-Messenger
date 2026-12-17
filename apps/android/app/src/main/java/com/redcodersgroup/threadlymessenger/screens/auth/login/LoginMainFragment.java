package com.redcodersgroup.threadlymessenger.screens.auth.login;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;
import androidx.navigation.Navigation;

import com.redcodersgroup.threadlymessenger.R;
import com.redcodersgroup.threadlymessenger.databinding.FragmentLoginMainBinding;

public class LoginMainFragment extends Fragment {
    FragmentLoginMainBinding binding;
    @Override
    public void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
    }

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        binding=FragmentLoginMainBinding.inflate(inflater,container,false);
        handleEvent();
        return binding.getRoot();
    }

    private void handleEvent(){
        binding.btnEmailLogin.setOnClickListener(v-> Navigation.findNavController(v).navigate(R.id.action_login_main_to_validation_action));
        binding.btnCreateAccount.setOnClickListener(v->Navigation.findNavController(v).navigate(R.id.action_login_main_to_registration_main));
    }
}
