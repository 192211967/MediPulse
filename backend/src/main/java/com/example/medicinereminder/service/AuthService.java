package com.example.medicinereminder.service;

import com.example.medicinereminder.dto.LoginRequest;
import com.example.medicinereminder.dto.LoginResponse;
import com.example.medicinereminder.dto.RegisterRequest;
import com.example.medicinereminder.exception.ResourceNotFoundException;
import com.example.medicinereminder.model.User;
import com.example.medicinereminder.repository.UserRepository;
import com.example.medicinereminder.security.JwtUtil;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private EmailService emailService;

    public LoginResponse register(RegisterRequest request) {
        // Check if user already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("User already exists with email: " + request.getEmail());
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        user.setRole("USER");
        user.setActive(true);

        User savedUser = userRepository.save(user);
        log.info("User registered: " + savedUser.getId());

        // Send welcome email
        emailService.sendRegistrationEmail(savedUser.getEmail(), savedUser.getName());

        // Generate JWT token
        String token = jwtUtil.generateToken(savedUser.getId(), savedUser.getEmail());

        return new LoginResponse(token, savedUser.getId(), savedUser.getEmail(), 
                savedUser.getName(), savedUser.getRole());
    }

    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + request.getEmail()));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        if (!user.isActive()) {
            throw new RuntimeException("User account is inactive");
        }

        log.info("User logged in: " + user.getId());

        String token = jwtUtil.generateToken(user.getId(), user.getEmail());

        return new LoginResponse(token, user.getId(), user.getEmail(), 
                user.getName(), user.getRole());
    }

    public User getUserById(String userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
    }
}
