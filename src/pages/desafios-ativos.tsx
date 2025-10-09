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

interface DesafioAtivo {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  nivel: string;
  duracao: string;
  pontuacao: number;
  emoji: string;
  cor: string;
  dataInicio: string;
  dataFim: string;
  progresso: number; // 0-100
  status: 'em_andamento' | 'concluido' | 'pendente';
  dataParticipacao: string;
  tentativas: number;
  melhorResultado?: string;
}

export default function DesafiosAtivos() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [desafios, setDesafios] = useState<DesafioAtivo[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtroStatus, setFiltroStatus] = useState<string>('todos');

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

    // Carregar dados dos desafios ativos
    const carregarDesafios = () => {
      try {
        // Dados mockados dos desafios ativos
        const desafiosData: DesafioAtivo[] = [
          {
            id: 1,
            titulo: "Set de embaixadinhas",
            descricao: "Mostre suas habilidades com a bola! Faça o máximo de embaixadinhas sem deixar cair.",
            categoria: "Futebol",
            nivel: "Básico",
            duracao: "5 minutos",
            pontuacao: 50,
            emoji: "⚽",
            cor: "bg-green-100",
            dataInicio: "15 Mai. 2025",
            dataFim: "30 Mai. 2025",
            progresso: 75,
            status: 'em_andamento',
            dataParticipacao: "16 Mai. 2025",
            tentativas: 2,
            melhorResultado: "23 embaixadinhas"
          },
          {
            id: 2,
            titulo: "Corrida de resistência",
            descricao: "Teste seu fôlego e resistência! Veja quem corre mais tempo sem parar.",
            categoria: "Atletismo",
            nivel: "Médio",
            duracao: "10 minutos",
            pontuacao: 75,
            emoji: "🏃‍♂️",
            cor: "bg-blue-100",
            dataInicio: "10 Mai. 2025",
            dataFim: "25 Mai. 2025",
            progresso: 100,
            status: 'concluido',
            dataParticipacao: "12 Mai. 2025",
            tentativas: 1,
            melhorResultado: "8 minutos 30 segundos"
          },
          {
            id: 3,
            titulo: "Flexões em sequência",
            descricao: "Desafio de força! Faça o máximo de flexões em 1 minuto.",
            categoria: "Musculação",
            nivel: "Avançado",
            duracao: "1 minuto",
            pontuacao: 100,
            emoji: "💪",
            cor: "bg-red-100",
            dataInicio: "20 Mai. 2025",
            dataFim: "05 Jun. 2025",
            progresso: 0,
            status: 'pendente',
            dataParticipacao: "20 Mai. 2025",
            tentativas: 0
          },
          {
            id: 4,
            titulo: "Natação livre",
            descricao: "Nade 50 metros no estilo livre no menor tempo possível.",
            categoria: "Natação",
            nivel: "Básico",
            duracao: "3 minutos",
            pontuacao: 60,
            emoji: "🏊‍♀️",
            cor: "bg-blue-200",
            dataInicio: "18 Mai. 2025",
            dataFim: "02 Jun. 2025",
            progresso: 40,
            status: 'em_andamento',
            dataParticipacao: "19 Mai. 2025",
            tentativas: 1,
            melhorResultado: "1 minuto 15 segundos"
          }
        ];

        setDesafios(desafiosData);
      } catch (error) {
        console.error('Erro ao carregar dados dos desafios:', error);
      } finally {
        setLoading(false);
      }
    };

    carregarDesafios();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('usuario');
    window.location.href = '/login';
  };

  const handleVerDetalhes = (desafioId: number) => {
    window.location.href = `/desafio-detalhes?id=${desafioId}`;
  };

  const handleContinuarDesafio = (desafioId: number) => {
    // Simular continuação do desafio
    alert('Redirecionando para o desafio...');
  };

  // Filtrar desafios baseado no status selecionado
  const desafiosFiltrados = desafios.filter(desafio => {
    if (filtroStatus === 'todos') return true;
    return desafio.status === filtroStatus;
  });

  // Obter status únicos para o filtro
  const status = ['todos', 'em_andamento', 'concluido', 'pendente'];

  const getStatusText = (status: string) => {
    switch (status) {
      case 'em_andamento': return 'Em andamento';
      case 'concluido': return 'Concluído';
      case 'pendente': return 'Pendente';
      default: return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'em_andamento': return 'text-blue-600 bg-blue-100';
      case 'concluido': return 'text-green-600 bg-green-100';
      case 'pendente': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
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
        {/* Título da página */}
        <div className="section">
          <h1 className="section-title">Meus Desafios Ativos</h1>
          <p className="text-secondary">Acompanhe o progresso dos desafios que você está participando</p>
        </div>

        {/* Filtros */}
        <div className="section">
          <div className="card">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Filtro por status */}
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filtrar por status:
                </label>
                <select
                  value={filtroStatus}
                  onChange={(e) => setFiltroStatus(e.target.value)}
                  className="input-field"
                >
                  {status.map(stat => (
                    <option key={stat} value={stat}>
                      {stat === 'todos' ? 'Todos os status' : getStatusText(stat)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de desafios ativos */}
        <div className="section">
          <h2 className="section-title">
            Desafios Participando ({desafiosFiltrados.length})
          </h2>
          
          {desafiosFiltrados.length === 0 ? (
            <div className="card text-center py-8">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-lg text-black mb-2">Nenhum desafio encontrado</h3>
              <p className="text-small">
                {filtroStatus !== 'todos' 
                  ? 'Tente ajustar os filtros para ver mais desafios.'
                  : 'Você ainda não está participando de nenhum desafio.'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {desafiosFiltrados.map((desafio) => (
                <div key={desafio.id} className="card">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 ${desafio.cor} rounded-full flex items-center justify-center flex-shrink-0`}>
                      <span className="text-lg">{desafio.emoji}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg text-black mb-1">{desafio.titulo}</h3>
                          <p className="text-small mb-2">{desafio.categoria} • {desafio.nivel}</p>
                        </div>
                        <div className="text-right">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(desafio.status)}`}>
                            {getStatusText(desafio.status)}
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-small mb-3">{desafio.descricao}</p>
                      
                      {/* Barra de progresso */}
                      <div className="mb-3">
                        <div className="flex justify-between text-xs text-gray-600 mb-1">
                          <span>Progresso</span>
                          <span>{desafio.progresso}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${desafio.progresso}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      {/* Informações adicionais */}
                      <div className="grid grid-cols-2 gap-4 mb-4 text-xs text-gray-600">
                        <div>
                          <p><strong>Pontuação:</strong> {desafio.pontuacao} pts</p>
                          <p><strong>Duração:</strong> {desafio.duracao}</p>
                        </div>
                        <div>
                          <p><strong>Tentativas:</strong> {desafio.tentativas}</p>
                          {desafio.melhorResultado && (
                            <p><strong>Melhor:</strong> {desafio.melhorResultado}</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex space-x-3">
                        <button 
                          onClick={() => handleVerDetalhes(desafio.id)}
                          className="btn-outline"
                        >
                          Ver detalhes
                        </button>
                        {desafio.status === 'em_andamento' && (
                          <button 
                            onClick={() => handleContinuarDesafio(desafio.id)}
                            className="btn-card"
                          >
                            Continuar
                          </button>
                        )}
                        {desafio.status === 'pendente' && (
                          <button 
                            onClick={() => handleContinuarDesafio(desafio.id)}
                            className="btn-card"
                          >
                            Começar
                          </button>
                        )}
                        {desafio.status === 'concluido' && (
                          <button className="btn-secondary">
                            Concluído
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Resumo dos desafios */}
        <div className="section">
          <div className="grid-3-cols">
            <div className="card text-center">
              <div className="text-2xl mb-2">🏃‍♂️</div>
              <h3 className="text-lg text-black mb-1">Em Andamento</h3>
              <p className="text-2xl font-bold text-blue-500">
                {desafios.filter(d => d.status === 'em_andamento').length}
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-2xl mb-2">✅</div>
              <h3 className="text-lg text-black mb-1">Concluídos</h3>
              <p className="text-2xl font-bold text-green-500">
                {desafios.filter(d => d.status === 'concluido').length}
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-2xl mb-2">⭐</div>
              <h3 className="text-lg text-black mb-1">Total de Pontos</h3>
              <p className="text-2xl font-bold text-yellow-500">
                {desafios.reduce((total, d) => total + (d.status === 'concluido' ? d.pontuacao : 0), 0)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
