package com.logitrack.backend.service;

import com.logitrack.backend.model.Usuario;
import com.logitrack.backend.repository.UsuarioRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UsuarioRepository repo;
    private final PasswordEncoder encoder;

    public AuthService(UsuarioRepository repo, PasswordEncoder encoder){
        this.repo = repo;
        this.encoder = encoder;
    }

    public Usuario registrar(Usuario u){
        u.setPassword(encoder.encode(u.getPassword()));
        return repo.save(u);
    }

    public boolean login(String username, String senha){
        Usuario user = repo.findByUsername(username);

        if(user == null){
            return false;
        }

        boolean match = encoder.matches(senha, user.getPassword());

        return match;
    }
}
