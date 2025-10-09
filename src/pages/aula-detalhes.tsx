'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import NavigationIcons from '../components/NavigationIcons';

interface Usuario {
  id: number;
  nome: string;
  email: string;
  tipo: string;
}

interface AulaDetalhes {
  id: number;
  titulo: string;
  professor: string;
  data: string;
  hora: string;
  local: string;
  status: string;
  categoria: string;
  nivel: string;
  duracao: string;
  descricao: string;
  objetivos: string[];
  materiais: string[];
  conteudo: string;
  observacoes: string;
  emoji: string;
  cor: string;
}

export default function AulaDetalhes() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [aula, setAula] = useState<AulaDetalhes | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar se há usuário logado
    const usuarioLogado = localStorage.getItem('usuario');
    if (usuarioLogado) {
      setUsuario(JSON.parse(usuarioLogado));
    } else {
      // Se não há usuário logado, redirecionar para login
      window.location.href = '/login';
      return;
    }

    // Simular carregamento dos dados da aula
    // Em uma aplicação real, isso viria de uma API com base no ID da aula
    const carregarAula = () => {
      try {
        // Dados mockados da aula - em uma aplicação real, isso viria da URL ou API
        const aulaData: AulaDetalhes = {
          id: 1,
          titulo: "Handebol",
          professor: "Professor Carlos",
          data: "15 Mai. 2025",
          hora: "16:00",
          local: "Quadra 3 (Presencial)",
          status: "Agendado",
          categoria: "Handebol",
          nivel: "Médio",
          duracao: "90 minutos",
          descricao: "Aula prática de handebol focada no desenvolvimento das técnicas fundamentais do esporte, incluindo passe, recepção, arremesso e movimentação em quadra.",
          objetivos: [
            "Desenvolver técnicas básicas de passe e recepção",
            "Melhorar a coordenação motora e agilidade",
            "Trabalhar trabalho em equipe e comunicação",
            "Praticar arremessos de diferentes distâncias"
          ],
          materiais: [
            "Bola de handebol oficial",
            "Cones para marcação",
            "Coletes para divisão de times",
            "Cronômetro"
          ],
          conteudo: "A aula será dividida em três partes principais: aquecimento (15 min), parte principal com exercícios técnicos e jogos (60 min), e alongamento final (15 min). Serão trabalhados os fundamentos básicos do handebol através de exercícios progressivos e jogos adaptados.",
          observacoes: "Trazer roupas confortáveis e tênis adequados para quadra. Hidratação será fornecida pela escola.",
          emoji: "🤾‍♀️",
          cor: "bg-blue-100"
        };

        setAula(aulaData);
      } catch (error) {
        console.error('Erro ao carregar dados da aula:', error);
      } finally {
        setLoading(false);
      }
    };

    carregarAula();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('usuario');
    window.location.href = '/login';
  };

  const handleVoltar = () => {
    router.back();
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="page-content">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-primary mx-auto mb-4"></div>
              <p className="text-small">Carregando...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!aula) {
    return (
      <div className="page-container">
        <div className="page-content">
          <div className="text-center">
            <h2 className="section-title">Aula não encontrada</h2>
            <p className="text-secondary">A aula solicitada não foi encontrada.</p>
            <button onClick={handleVoltar} className="btn-primary mt-4">
              Voltar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <img 
              src="/images/logo_home.png" 
              alt="PlayFit Logo" 
              className="h-8 w-auto"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                const fallback = target.nextElementSibling as HTMLElement;
                if (target && fallback) {
                  target.style.display = 'none';
                  fallback.style.display = 'flex';
                }
              }}
            />
            <div className="flex items-center space-x-2" style={{display: 'none'}}>
              <span>PlayFit</span>
              <span className="text-2xl">🏃‍♂️</span>
            </div>
          </div>

          {/* Ícones de navegação */}
          <NavigationIcons activeIcon="calendar" />

          {/* Avatar do usuário e informações */}
          <div className="flex items-center space-x-3">
            <div className="avatar">
              <img 
                src="/images/avatar_usuario.png" 
                alt="Avatar do usuário" 
                className="w-full h-full object-cover rounded-full"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (target && fallback) {
                    target.style.display = 'none';
                    fallback.style.display = 'flex';
                  }
                }}
              />
              <span className="text-lg" style={{display: 'none'}}>😊</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-black">
                Olá, {usuario?.nome || 'Usuário'}!
              </span>
              <span className="text-xs text-gray-500">
                Hoje, {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' })}.
              </span>
            </div>
            <button 
              onClick={handleLogout}
              className="relative p-2 text-gray-600 hover:text-red-500 transition-colors"
              title="Sair"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>
      </header>

      <div className="page-content">
        {/* Cabeçalho da aula */}
        <div className="section">
          <div className="card">
            <div className="flex items-start space-x-4 mb-6">
              <div className={`w-16 h-16 ${aula.cor} rounded-full flex items-center justify-center flex-shrink-0`}>
                <span className="text-2xl">{aula.emoji}</span>
              </div>
              <div className="flex-1">
                <h1 className="text-2xl text-black mb-2">{aula.titulo}</h1>
                <p className="text-small mb-3">{aula.professor}</p>
                <div className="flex space-x-3 mb-4">
                  <span className="status-badge status-scheduled">{aula.categoria}</span>
                  <span className="status-badge status-scheduled">{aula.nivel}</span>
                  <span className="status-badge status-scheduled">{aula.duracao}</span>
                </div>
                <div className="text-small">
                  <p><strong>Data:</strong> {aula.data}</p>
                  <p><strong>Horário:</strong> {aula.hora}</p>
                  <p><strong>Local:</strong> {aula.local}</p>
                </div>
              </div>
            </div>
            <div className="flex space-x-4">
              <button className="btn-card">
                {aula.status}
              </button>
              <button className="btn-outline">
                Compartilhar
              </button>
            </div>
          </div>
        </div>

        {/* Descrição da aula */}
        <div className="section">
          <h2 className="section-title">Sobre a aula</h2>
          <div className="card">
            <p className="text-secondary">{aula.descricao}</p>
          </div>
        </div>

        {/* Objetivos */}
        <div className="section">
          <h2 className="section-title">Objetivos da aula</h2>
          <div className="card">
            <ul className="space-y-2">
              {aula.objetivos.map((objetivo, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-red-500 mt-1">•</span>
                  <span className="text-secondary">{objetivo}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="section">
          <h2 className="section-title">Conteúdo da aula</h2>
          <div className="card">
            <p className="text-secondary">{aula.conteudo}</p>
          </div>
        </div>

        {/* Materiais necessários */}
        <div className="section">
          <h2 className="section-title">Materiais necessários</h2>
          <div className="card">
            <ul className="space-y-2">
              {aula.materiais.map((material, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-blue-500 mt-1">✓</span>
                  <span className="text-secondary">{material}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Observações */}
        {aula.observacoes && (
          <div className="section">
            <h2 className="section-title">Observações importantes</h2>
            <div className="card">
              <p className="text-secondary">{aula.observacoes}</p>
            </div>
          </div>
        )}

        {/* Ações */}
        <div className="section">
          <div className="flex space-x-4">
            <button className="btn-primary flex-1">
              Confirmar presença
            </button>
            <button 
              className="btn-secondary flex-1"
              onClick={() => window.location.href = '/agenda'}
            >
              Adicionar ao calendário
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
