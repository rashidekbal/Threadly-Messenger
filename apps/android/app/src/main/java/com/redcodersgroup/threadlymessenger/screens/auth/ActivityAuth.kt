package com.redcodersgroup.threadlymessenger.screens.auth

import android.os.Bundle
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.graphics.Insets
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.marginBottom
import com.redcodersgroup.threadlymessenger.R
import com.redcodersgroup.threadlymessenger.databinding.ActivityAuthBinding

class ActivityAuth : AppCompatActivity() {
    private lateinit var binding: ActivityAuthBinding
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        binding=ActivityAuthBinding.inflate(layoutInflater)
        enableEdgeToEdge()
        setContentView(binding.root)
        ViewCompat.setOnApplyWindowInsetsListener(binding.main) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, 0, systemBars.right, 0)
           handleInsets(systemBars)
            insets
        }


    }

    fun handleInsets(insets: Insets){
        val bottomInset = insets.bottom
        binding.topGradient.layoutParams.height=bottomInset
        binding.fragmentContainer.setPadding(0,0,0,bottomInset)



    }
}