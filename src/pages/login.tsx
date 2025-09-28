'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !senha) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Primeiro tenta conectar com o backend
      const response = await fetch(`http://localhost:3001/usuarios?email=${email}&senha=${senha}`)
        .catch(() => null);

      if (response && response.ok) {
        // Backend disponível - usar dados reais
        const usuarios = await response.json();
        if (usuarios.length > 0) {
          localStorage.setItem('usuario', JSON.stringify(usuarios[0]));
          router.push('/home');
          return;
        } else {
          setError('Email ou senha incorretos');
          return;
        }
      } else {
        // Backend não disponível - usar dados mockados
        const usuariosMock = [
          { id: 1, nome: "Alice Campos", email: "alice@email.com", senha: "123456", tipo: "aluno" },
          { id: 2, nome: "Prof. Cecília", email: "cecilia@email.com", senha: "123456", tipo: "professor" }
        ];

        const usuario = usuariosMock.find(u => u.email === email && u.senha === senha);
        
        if (usuario) {
          // Login bem-sucedido
          localStorage.setItem('usuario', JSON.stringify(usuario));
          router.push('/home');
          return;
        } else {
          setError('Email ou senha incorretos');
          return;
        }
      }
    } catch (error) {
      setError('Erro ao fazer login. Tente novamente.');
      console.error('Erro no login:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-main">
      <div className="container-content">
        {/* Logotipo PlayFit */}
        <h1 className="title-main">
          PlayFit
        </h1>
        
        {/* Título */}
        <h2 className="font-bold text-xl text-black mb-2">
          Acesse sua conta
        </h2>
        
        {/* Subtítulo */}
        <p className="text-small mb-8">
          Coloque seu e-mail e senha para logar
        </p>
        
        {/* Formulário de login */}
        <div className="space-y-4 mb-6">
          {/* Campo Email */}
          <div>
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
            />
          </div>
          
          {/* Campo Senha */}
          <div className="input-password">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="input-field"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="password-toggle"
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>

          {/* Link "Esqueceu sua senha?" */}
          <div className="text-right">
            <a 
              href="#" 
              className="link-primary"
            >
              Esqueceu sua senha?
            </a>
          </div>

          {/* Mensagem de erro */}
          {error && (
            <div className="text-red-500 text-sm">
              {error}
            </div>
          )}
        </div>
        
        {/* Botão principal */}
        <div className="mb-6">
          <button 
            onClick={handleLogin}
            disabled={loading}
            className="btn-primary disabled:opacity-50"
          >
            {loading ? 'Entrando...' : 'Acessar conta'}
          </button>
        </div>

        {/* Separador */}
        <div className="separator">
          <div className="separator-line"></div>
          <span className="separator-text">Ou</span>
          <div className="separator-line"></div>
        </div>

        {/* Botões sociais */}
        <div className="space-y-3 mb-6">
          {/* Botão Google */}
          <button className="btn-social">
            <span className="text-lg">🔍</span>
            <span>Continuar com Google</span>
          </button>
          
          {/* Botão Facebook */}
          <button className="btn-social">
            <span className="text-lg">📘</span>
            <span>Continuar com Facebook</span>
          </button>
        </div>
        
        {/* Link de cadastro */}
        <div className="text-center">
          <span className="text-small">
            Ainda não tem uma conta?{' '}
            <Link 
              href="/acessar" 
              className="text-link"
            >
              Crie agora!
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
