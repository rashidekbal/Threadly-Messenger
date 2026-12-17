package com.redcodersgroup.threadlymessenger.screens.auth.registration;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;
import androidx.navigation.Navigation;

import com.redcodersgroup.threadlymessenger.R;
import com.redcodersgroup.threadlymessenger.databinding.FragmentRegistrationMainBinding;

public class RegistrationMainFragment extends Fragment {
    FragmentRegistrationMainBinding binding;
    @Override
    public void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
    }

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        binding = FragmentRegistrationMainBinding.inflate(inflater,container,false);
        setEventHandler();
        return binding.getRoot();
    }

    private void setEventHandler(){
        binding.btnSignIn.setOnClickListener(v->{
            Navigation.findNavController(v).navigate(R.id.action_registration_main_to_login_main);
        });
    }
}
