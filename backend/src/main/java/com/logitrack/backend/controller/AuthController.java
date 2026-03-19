package com.logitrack.backend.controller;

import com.logitrack.backend.model.Usuario;
import com.logitrack.backend.service.AuthService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.crypto.password.PasswordEncoder;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService service;
    private final PasswordEncoder encoder;

    public AuthController(AuthService service, PasswordEncoder encoder){
        this.service = service;
        this.encoder = encoder;
    }

    @PostMapping("/login")
    public String login(@RequestBody Usuario u){
        boolean ok = service.login(u.getUsername(), u.getPassword());
        return ok ? "OK" : "ERRO";
    }

    @PostMapping("/gerar-hash")
    public String gerarHash(@RequestBody String senha){
        return encoder.encode(senha);
    }
}
