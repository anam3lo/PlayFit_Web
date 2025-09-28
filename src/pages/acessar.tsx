'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Acessar() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleCadastro = async () => {
    if (!nome || !email || !senha || !confirmarSenha) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    if (senha !== confirmarSenha) {
      setError('As senhas não coincidem');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Simular cadastro - em um projeto real, faria POST para a API
      const novoUsuario = {
        id: Date.now(),
        nome,
        email,
        senha,
        tipo: 'aluno'
      };

      // Simular delay da API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Salvar usuário e redirecionar
      localStorage.setItem('usuario', JSON.stringify(novoUsuario));
      router.push('/home');
    } catch (error) {
      setError('Erro ao criar conta. Tente novamente.');
      console.error('Erro no cadastro:', error);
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
          Crie sua conta
        </h2>
        
        {/* Subtítulo */}
        <p className="text-small mb-8">
          Preencha seus dados para começar
        </p>
        
        {/* Formulário de cadastro */}
        <div className="space-y-4 mb-6">
          {/* Campo Nome completo */}
          <div>
            <input
              type="text"
              placeholder="Nome completo"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="input-field"
            />
          </div>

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

          {/* Campo Confirmar Senha */}
          <div className="input-password">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Confirmar senha"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              className="input-field"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="password-toggle"
            >
              {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
            </button>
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
            onClick={handleCadastro}
            disabled={loading}
            className="btn-primary disabled:opacity-50"
          >
            {loading ? 'Criando conta...' : 'Cadastrar conta'}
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
        
        {/* Link de login */}
        <div className="text-center">
          <span className="text-small">
            Já tem uma conta?{' '}
            <Link 
              href="/login" 
              className="text-link"
            >
              Acesse agora!
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}
