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

interface DesafioDetalhes {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  nivel: string;
  duracao: string;
  pontuacao: number;
  emoji: string;
  cor: string;
  descricaoCompleta: string;
  regras: string[];
  materiais: string[];
  instrucoes: string[];
  premio: string;
  dataInicio: string;
  dataFim: string;
  participantes: number;
  status: string;
}

export default function DesafioDetalhes() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [desafio, setDesafio] = useState<DesafioDetalhes | null>(null);
  const [loading, setLoading] = useState(true);
  const [participando, setParticipando] = useState(false);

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

    // Simular carregamento dos dados do desafio
    const carregarDesafio = () => {
      try {
        // Dados mockados do desafio - em uma aplicação real, isso viria da URL ou API
        const desafioData: DesafioDetalhes = {
          id: 1,
          titulo: "Set de embaixadinhas",
          descricao: "Mostre suas habilidades com a bola! Faça o máximo de embaixadinhas sem deixar cair e marque pontos para sua turma.",
          categoria: "Futebol",
          nivel: "Básico",
          duracao: "5 minutos",
          pontuacao: 50,
          emoji: "⚽",
          cor: "bg-green-100",
          descricaoCompleta: "Este desafio testa sua habilidade técnica com a bola de futebol. O objetivo é realizar o maior número possível de embaixadinhas consecutivas sem deixar a bola cair no chão. Cada embaixadinha válida conta pontos para sua turma no ranking geral da escola.",
          regras: [
            "A bola deve ser tocada apenas com os pés, pernas ou cabeça",
            "Não é permitido usar as mãos ou braços",
            "A bola não pode tocar o chão durante a sequência",
            "Cada tentativa tem duração máxima de 5 minutos",
            "É permitido até 3 tentativas por participante",
            "O resultado final será a melhor tentativa registrada"
          ],
          materiais: [
            "Bola de futebol oficial",
            "Cronômetro",
            "Área livre de 3x3 metros",
            "Formulário de registro"
          ],
          instrucoes: [
            "Posicione-se em uma área livre e segura",
            "Inicie o cronômetro quando começar a embaixadinha",
            "Conte em voz alta cada toque na bola",
            "Pare o cronômetro quando a bola cair",
            "Registre o resultado no formulário",
            "Tire uma foto ou vídeo como comprovação"
          ],
          premio: "100 pontos para a turma + certificado de participação",
          dataInicio: "15 Mai. 2025",
          dataFim: "30 Mai. 2025",
          participantes: 24,
          status: "Ativo"
        };

        setDesafio(desafioData);
      } catch (error) {
        console.error('Erro ao carregar dados do desafio:', error);
      } finally {
        setLoading(false);
      }
    };

    carregarDesafio();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('usuario');
    window.location.href = '/login';
  };

  const handleVoltar = () => {
    router.back();
  };

  const handleParticipar = () => {
    setParticipando(true);
    // Simular participação no desafio
    setTimeout(() => {
      alert('Parabéns! Você se inscreveu no desafio. Boa sorte!');
      setParticipando(false);
    }, 1000);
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

  if (!desafio) {
    return (
      <div className="page-container">
        <div className="page-content">
          <div className="text-center">
            <h2 className="section-title">Desafio não encontrado</h2>
            <p className="text-secondary">O desafio solicitado não foi encontrado.</p>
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
          <NavigationIcons activeIcon="desafios" />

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
        {/* Cabeçalho do desafio */}
        <div className="section">
          <div className="card">
            <div className="flex items-start space-x-4 mb-6">
              <div className={`w-16 h-16 ${desafio.cor} rounded-full flex items-center justify-center flex-shrink-0`}>
                <span className="text-2xl">{desafio.emoji}</span>
              </div>
              <div className="flex-1">
                <h1 className="text-2xl text-black mb-2">{desafio.titulo}</h1>
                <p className="text-small mb-3">{desafio.categoria} • {desafio.nivel}</p>
                <div className="flex space-x-3 mb-4">
                  <span className="status-badge status-scheduled">{desafio.duracao}</span>
                  <span className="status-badge status-scheduled">{desafio.pontuacao} pontos</span>
                  <span className="status-badge status-scheduled">{desafio.participantes} participantes</span>
                </div>
                <div className="text-small">
                  <p><strong>Período:</strong> {desafio.dataInicio} - {desafio.dataFim}</p>
                  <p><strong>Status:</strong> {desafio.status}</p>
                </div>
              </div>
            </div>
            <div className="flex space-x-4">
              <button 
                className={`btn-primary flex-1 ${participando ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={handleParticipar}
                disabled={participando}
              >
                {participando ? 'Participando...' : 'Participar do desafio'}
              </button>
              <button className="btn-outline">
                Compartilhar
              </button>
            </div>
          </div>
        </div>

        {/* Descrição completa */}
        <div className="section">
          <h2 className="section-title">Sobre o desafio</h2>
          <div className="card">
            <p className="text-secondary">{desafio.descricaoCompleta}</p>
          </div>
        </div>

        {/* Regras */}
        <div className="section">
          <h2 className="section-title">Regras do desafio</h2>
          <div className="card">
            <ul className="space-y-3">
              {desafio.regras.map((regra, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-red-500 mt-1 font-bold">{index + 1}.</span>
                  <span className="text-secondary">{regra}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Instruções */}
        <div className="section">
          <h2 className="section-title">Como participar</h2>
          <div className="card">
            <ol className="space-y-3">
              {desafio.instrucoes.map((instrucao, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-blue-500 mt-1 font-bold">{index + 1}.</span>
                  <span className="text-secondary">{instrucao}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Materiais necessários */}
        <div className="section">
          <h2 className="section-title">Materiais necessários</h2>
          <div className="card">
            <ul className="space-y-2">
              {desafio.materiais.map((material, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span className="text-secondary">{material}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Premiação */}
        <div className="section">
          <h2 className="section-title">Premiação</h2>
          <div className="card">
            <div className="text-center">
              <div className="text-4xl mb-4">🏆</div>
              <p className="text-lg text-black font-medium mb-2">{desafio.premio}</p>
              <p className="text-small text-gray-600">
                Pontos serão creditados automaticamente na conta da turma após a validação do resultado.
              </p>
            </div>
          </div>
        </div>

        {/* Estatísticas do desafio */}
        <div className="section">
          <div className="grid-3-cols">
            <div className="card text-center">
              <div className="text-2xl mb-2">👥</div>
              <h3 className="text-lg text-black mb-1">Participantes</h3>
              <p className="text-2xl font-bold text-blue-500">{desafio.participantes}</p>
            </div>
            
            <div className="card text-center">
              <div className="text-2xl mb-2">⭐</div>
              <h3 className="text-lg text-black mb-1">Pontuação</h3>
              <p className="text-2xl font-bold text-yellow-500">{desafio.pontuacao}</p>
            </div>
            
            <div className="card text-center">
              <div className="text-2xl mb-2">⏱️</div>
              <h3 className="text-lg text-black mb-1">Duração</h3>
              <p className="text-2xl font-bold text-green-500">{desafio.duracao}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
