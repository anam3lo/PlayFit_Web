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

interface AlunoRanking {
  id: number;
  nome: string;
  turma: string;
  pontos: number;
  avatar: string;
  posicao: number;
  desafiosCompletos: number;
  aulasParticipadas: number;
  nivel: string;
  corNivel: string;
}

interface EstatisticasGerais {
  totalAlunos: number;
  totalPontos: number;
  desafiosAtivos: number;
  aulasHoje: number;
}

export default function Ranking() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [ranking, setRanking] = useState<AlunoRanking[]>([]);
  const [estatisticas, setEstatisticas] = useState<EstatisticasGerais | null>(null);
  const [loading, setLoading] = useState(true);
  const [filtroTurma, setFiltroTurma] = useState<string>('todas');
  const [periodo, setPeriodo] = useState<string>('geral');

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

    // Carregar dados do ranking
    const carregarRanking = () => {
      try {
        // Dados mockados do ranking
        const rankingData: AlunoRanking[] = [
          {
            id: 1,
            nome: "Alice Campos",
            turma: "Ensino Médio II",
            pontos: 1250,
            avatar: "😊",
            posicao: 1,
            desafiosCompletos: 8,
            aulasParticipadas: 15,
            nivel: "Campeão",
            corNivel: "text-yellow-600 bg-yellow-100"
          },
          {
            id: 2,
            nome: "Pedro Silva",
            turma: "Ensino Médio I",
            pontos: 1180,
            avatar: "😊",
            posicao: 2,
            desafiosCompletos: 7,
            aulasParticipadas: 12,
            nivel: "Expert",
            corNivel: "text-purple-600 bg-purple-100"
          },
          {
            id: 3,
            nome: "Ana Costa",
            turma: "Ensino Médio II",
            pontos: 1100,
            avatar: "😊",
            posicao: 3,
            desafiosCompletos: 6,
            aulasParticipadas: 14,
            nivel: "Expert",
            corNivel: "text-purple-600 bg-purple-100"
          },
          {
            id: 4,
            nome: "Carlos Santos",
            turma: "Ensino Médio I",
            pontos: 950,
            avatar: "😊",
            posicao: 4,
            desafiosCompletos: 5,
            aulasParticipadas: 10,
            nivel: "Avançado",
            corNivel: "text-blue-600 bg-blue-100"
          },
          {
            id: 5,
            nome: "Mariana Oliveira",
            turma: "Ensino Médio II",
            pontos: 875,
            avatar: "😊",
            posicao: 5,
            desafiosCompletos: 4,
            aulasParticipadas: 11,
            nivel: "Avançado",
            corNivel: "text-blue-600 bg-blue-100"
          },
          {
            id: 6,
            nome: "João Pereira",
            turma: "Ensino Médio I",
            pontos: 720,
            avatar: "😊",
            posicao: 6,
            desafiosCompletos: 3,
            aulasParticipadas: 8,
            nivel: "Intermediário",
            corNivel: "text-green-600 bg-green-100"
          },
          {
            id: 7,
            nome: "Lucas Ferreira",
            turma: "Ensino Médio II",
            pontos: 650,
            avatar: "😊",
            posicao: 7,
            desafiosCompletos: 2,
            aulasParticipadas: 9,
            nivel: "Intermediário",
            corNivel: "text-green-600 bg-green-100"
          },
          {
            id: 8,
            nome: "Isabella Rocha",
            turma: "Ensino Médio I",
            pontos: 540,
            avatar: "😊",
            posicao: 8,
            desafiosCompletos: 2,
            aulasParticipadas: 6,
            nivel: "Iniciante",
            corNivel: "text-gray-600 bg-gray-100"
          }
        ];

        const estatisticasData: EstatisticasGerais = {
          totalAlunos: 8,
          totalPontos: 7265,
          desafiosAtivos: 12,
          aulasHoje: 4
        };

        setRanking(rankingData);
        setEstatisticas(estatisticasData);
      } catch (error) {
        console.error('Erro ao carregar dados do ranking:', error);
      } finally {
        setLoading(false);
      }
    };

    carregarRanking();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('usuario');
    window.location.href = '/login';
  };

  const handleVerPerfil = (alunoId: number) => {
    // Simular visualização do perfil do aluno
    alert('Visualizando perfil do aluno...');
  };

  // Filtrar ranking baseado na turma selecionada
  const rankingFiltrado = ranking.filter(aluno => {
    if (filtroTurma === 'todas') return true;
    return aluno.turma === filtroTurma;
  });

  // Obter turmas únicas para o filtro
  const turmas = ['todas', ...Array.from(new Set(ranking.map(aluno => aluno.turma)))];

  const getPosicaoIcon = (posicao: number) => {
    switch (posicao) {
      case 1: return "🥇";
      case 2: return "🥈";
      case 3: return "🥉";
      default: return `#${posicao}`;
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
          <NavigationIcons activeIcon="chart" />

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
          <h1 className="section-title">Ranking dos Alunos</h1>
          <p className="text-secondary">Acompanhe o desempenho e pontuação dos estudantes</p>
        </div>

        {/* Estatísticas gerais */}
        {estatisticas && (
          <div className="section">
            <div className="grid-3-cols">
              <div className="card text-center">
                <div className="text-2xl mb-2">👥</div>
                <h3 className="text-lg text-black mb-1">Total de Alunos</h3>
                <p className="text-2xl font-bold text-blue-500">{estatisticas.totalAlunos}</p>
              </div>
              
              <div className="card text-center">
                <div className="text-2xl mb-2">⭐</div>
                <h3 className="text-lg text-black mb-1">Pontos Totais</h3>
                <p className="text-2xl font-bold text-yellow-500">{estatisticas.totalPontos.toLocaleString()}</p>
              </div>
              
              <div className="card text-center">
                <div className="text-2xl mb-2">🏆</div>
                <h3 className="text-lg text-black mb-1">Desafios Ativos</h3>
                <p className="text-2xl font-bold text-green-500">{estatisticas.desafiosAtivos}</p>
              </div>
            </div>
          </div>
        )}

        {/* Filtros */}
        <div className="section">
          <div className="card">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Filtro por turma */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filtrar por turma:
                </label>
                <select
                  value={filtroTurma}
                  onChange={(e) => setFiltroTurma(e.target.value)}
                  className="input-field"
                >
                  {turmas.map(turma => (
                    <option key={turma} value={turma}>
                      {turma === 'todas' ? 'Todas as turmas' : turma}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filtro por período */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Período:
                </label>
                <select
                  value={periodo}
                  onChange={(e) => setPeriodo(e.target.value)}
                  className="input-field"
                >
                  <option value="geral">Geral</option>
                  <option value="mes">Este mês</option>
                  <option value="semana">Esta semana</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Ranking */}
        <div className="section">
          <h2 className="section-title">
            Classificação {filtroTurma !== 'todas' ? `- ${filtroTurma}` : ''}
          </h2>
          
          {rankingFiltrado.length === 0 ? (
            <div className="card text-center py-8">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-lg text-black mb-2">Nenhum aluno encontrado</h3>
              <p className="text-small">
                Tente ajustar os filtros para ver mais resultados.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {rankingFiltrado.map((aluno) => (
                <div key={aluno.id} className="card">
                  <div className="flex items-center space-x-4">
                    {/* Posição */}
                    <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold text-gray-700">
                        {getPosicaoIcon(aluno.posicao)}
                      </span>
                    </div>

                    {/* Avatar */}
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">{aluno.avatar}</span>
                    </div>

                    {/* Informações do aluno */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-lg text-black font-medium">{aluno.nome}</h3>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${aluno.corNivel}`}>
                            {aluno.nivel}
                          </span>
                          <span className="text-lg font-bold text-yellow-500">
                            {aluno.pontos.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-small text-gray-600 mb-2">{aluno.turma}</p>
                      
                      <div className="flex space-x-4 text-xs text-gray-500">
                        <span>{aluno.desafiosCompletos} desafios</span>
                        <span>{aluno.aulasParticipadas} aulas</span>
                      </div>
                    </div>

                    {/* Botão de ação */}
                    <button 
                      onClick={() => handleVerPerfil(aluno.id)}
                      className="btn-outline"
                    >
                      Ver perfil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pódio */}
        <div className="section">
          <h2 className="section-title">Pódio</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 2º lugar */}
            {rankingFiltrado[1] && (
              <div className="card text-center order-2 md:order-1">
                <div className="text-3xl mb-2">🥈</div>
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">{rankingFiltrado[1].avatar}</span>
                </div>
                <h3 className="text-lg text-black font-medium mb-1">{rankingFiltrado[1].nome}</h3>
                <p className="text-small text-gray-600 mb-2">{rankingFiltrado[1].turma}</p>
                <p className="text-xl font-bold text-yellow-500">{rankingFiltrado[1].pontos.toLocaleString()}</p>
              </div>
            )}

            {/* 1º lugar */}
            {rankingFiltrado[0] && (
              <div className="card text-center order-1 md:order-2">
                <div className="text-4xl mb-2">🥇</div>
                <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-3xl">{rankingFiltrado[0].avatar}</span>
                </div>
                <h3 className="text-xl text-black font-bold mb-1">{rankingFiltrado[0].nome}</h3>
                <p className="text-small text-gray-600 mb-2">{rankingFiltrado[0].turma}</p>
                <p className="text-2xl font-bold text-yellow-500">{rankingFiltrado[0].pontos.toLocaleString()}</p>
                <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-medium rounded-full mt-2">
                  Campeão!
                </span>
              </div>
            )}

            {/* 3º lugar */}
            {rankingFiltrado[2] && (
              <div className="card text-center order-3">
                <div className="text-3xl mb-2">🥉</div>
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">{rankingFiltrado[2].avatar}</span>
                </div>
                <h3 className="text-lg text-black font-medium mb-1">{rankingFiltrado[2].nome}</h3>
                <p className="text-small text-gray-600 mb-2">{rankingFiltrado[2].turma}</p>
                <p className="text-xl font-bold text-yellow-500">{rankingFiltrado[2].pontos.toLocaleString()}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
