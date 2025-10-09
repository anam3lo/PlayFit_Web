'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import NavigationIcons from '../components/NavigationIcons';

interface Usuario {
  id: number;
  nome: string;
  email: string;
  tipo: string;
  dataNascimento: string;
  turma: string;
  avatar: string;
  telefone: string;
  endereco: string;
}

interface EstatisticasUsuario {
  pontosTotais: number;
  desafiosCompletos: number;
  aulasParticipadas: number;
  posicaoRanking: number;
  nivel: string;
  corNivel: string;
  conquistas: string[];
  ultimaAtividade: string;
  tempoAtivo: string;
}

interface AulaRecente {
  id: number;
  titulo: string;
  data: string;
  status: string;
  professor: string;
}

interface DesafioRecente {
  id: number;
  titulo: string;
  data: string;
  status: string;
  pontuacao: number;
}

export default function Perfil() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [estatisticas, setEstatisticas] = useState<EstatisticasUsuario | null>(null);
  const [aulasRecentes, setAulasRecentes] = useState<AulaRecente[]>([]);
  const [desafiosRecentes, setDesafiosRecentes] = useState<DesafioRecente[]>([]);
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(false);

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

    // Carregar dados do perfil
    const carregarPerfil = () => {
      try {
        // Dados mockados do usuário
        const usuarioData: Usuario = {
          id: 1,
          nome: "Alice Campos",
          email: "alice.campos@escola.com",
          tipo: "aluno",
          dataNascimento: "12/08/2004",
          turma: "Ensino Médio II",
          avatar: "😊",
          telefone: "(11) 98765-4321",
          endereco: "Rua das Palmeiras, 456 - São Paulo, SP"
        };

        const estatisticasData: EstatisticasUsuario = {
          pontosTotais: 875,
          desafiosCompletos: 4,
          aulasParticipadas: 11,
          posicaoRanking: 1,
          nivel: "Avançado",
          corNivel: "text-blue-600 bg-blue-100",
          conquistas: [
            "Primeiro desafio completado",
            "10 aulas participadas",
            "Top 10 no ranking",
            "Desafio de natação vencido"
          ],
          ultimaAtividade: "2 horas atrás",
          tempoAtivo: "15 dias"
        };

        const aulasData: AulaRecente[] = [
          {
            id: 1,
            titulo: "Handebol",
            data: "15 Mai. 2025",
            status: "Agendado",
            professor: "Professor Carlos"
          },
          {
            id: 2,
            titulo: "Ginástica Olímpica",
            data: "18 Mai. 2025",
            status: "Agendado",
            professor: "Professora Cecília"
          },
          {
            id: 3,
            titulo: "Natação",
            data: "20 Mai. 2025",
            status: "Concluído",
            professor: "Professor Marcos"
          }
        ];

        const desafiosData: DesafioRecente[] = [
          {
            id: 1,
            titulo: "Set de embaixadinhas",
            data: "16 Mai. 2025",
            status: "Em andamento",
            pontuacao: 50
          },
          {
            id: 2,
            titulo: "Corrida de resistência",
            data: "12 Mai. 2025",
            status: "Concluído",
            pontuacao: 75
          },
          {
            id: 3,
            titulo: "Flexões em sequência",
            data: "20 Mai. 2025",
            status: "Pendente",
            pontuacao: 100
          }
        ];

        setUsuario(usuarioData);
        setEstatisticas(estatisticasData);
        setAulasRecentes(aulasData);
        setDesafiosRecentes(desafiosData);
      } catch (error) {
        console.error('Erro ao carregar dados do perfil:', error);
      } finally {
        setLoading(false);
      }
    };

    carregarPerfil();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('usuario');
    window.location.href = '/login';
  };

  const handleEditarPerfil = () => {
    setEditando(!editando);
  };

  const handleSalvarPerfil = () => {
    // Simular salvamento do perfil
    alert('Perfil atualizado com sucesso!');
    setEditando(false);
  };

  const handleVerAula = (aulaId: number) => {
    window.location.href = `/aula-detalhes?id=${aulaId}`;
  };

  const handleVerDesafio = (desafioId: number) => {
    window.location.href = `/desafio-detalhes?id=${desafioId}`;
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

  if (!usuario || !estatisticas) {
    return (
      <div className="page-container">
        <div className="page-content">
          <div className="text-center">
            <h2 className="section-title">Erro ao carregar perfil</h2>
            <p className="text-secondary">Não foi possível carregar as informações do perfil.</p>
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
          <NavigationIcons activeIcon="profile" />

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
                Olá, {usuario.nome}!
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
        {/* Cabeçalho do perfil */}
        <div className="section">
          <div className="card">
            <div className="flex items-start space-x-6 mb-6">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-4xl">{usuario.avatar}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-2xl text-black mb-2">{usuario.nome}</h1>
                    <p className="text-small mb-3">{usuario.turma}</p>
                    <div className="flex space-x-3 mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${estatisticas.corNivel}`}>
                        {estatisticas.nivel}
                      </span>
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                        #{estatisticas.posicaoRanking} no ranking
                      </span>
                    </div>
                  </div>
                  <button 
                    onClick={handleEditarPerfil}
                    className="btn-outline"
                  >
                    {editando ? 'Cancelar' : 'Editar perfil'}
                  </button>
                </div>
                
                <div className="text-small text-gray-600">
                  <p><strong>Última atividade:</strong> {estatisticas.ultimaAtividade}</p>
                  <p><strong>Tempo ativo:</strong> {estatisticas.tempoAtivo}</p>
                </div>
              </div>
            </div>
            
            {editando && (
              <div className="border-t pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nome completo</label>
                    <input 
                      type="text" 
                      defaultValue={usuario.nome}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
                    <input 
                      type="email" 
                      defaultValue={usuario.email}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                    <input 
                      type="tel" 
                      defaultValue={usuario.telefone}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Data de nascimento</label>
                    <input 
                      type="date" 
                      defaultValue={usuario.dataNascimento.split('/').reverse().join('-')}
                      className="input-field"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Endereço</label>
                  <input 
                    type="text" 
                    defaultValue={usuario.endereco}
                    className="input-field"
                  />
                </div>
                <div className="flex space-x-3">
                  <button 
                    onClick={handleSalvarPerfil}
                    className="btn-primary"
                  >
                    Salvar alterações
                  </button>
                  <button 
                    onClick={() => setEditando(false)}
                    className="btn-secondary"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Estatísticas */}
        <div className="section">
          <h2 className="section-title">Minhas Estatísticas</h2>
          <div className="grid-3-cols">
            <div className="card text-center">
              <div className="text-2xl mb-2">⭐</div>
              <h3 className="text-lg text-black mb-1">Pontos Totais</h3>
              <p className="text-2xl font-bold text-yellow-500">{estatisticas.pontosTotais.toLocaleString()}</p>
            </div>
            
            <div className="card text-center">
              <div className="text-2xl mb-2">🏆</div>
              <h3 className="text-lg text-black mb-1">Desafios Completos</h3>
              <p className="text-2xl font-bold text-green-500">{estatisticas.desafiosCompletos}</p>
            </div>
            
            <div className="card text-center">
              <div className="text-2xl mb-2">📚</div>
              <h3 className="text-lg text-black mb-1">Aulas Participadas</h3>
              <p className="text-2xl font-bold text-blue-500">{estatisticas.aulasParticipadas}</p>
            </div>
          </div>
        </div>

        {/* Conquistas */}
        <div className="section">
          <h2 className="section-title">Conquistas</h2>
          <div className="card">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {estatisticas.conquistas.map((conquista, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                    <span className="text-yellow-600">🏅</span>
                  </div>
                  <span className="text-secondary">{conquista}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Aulas recentes */}
        <div className="section">
          <h2 className="section-title">Aulas Recentes</h2>
          <div className="space-y-3">
            {aulasRecentes.map((aula) => (
              <div key={aula.id} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-lg">📚</span>
                    </div>
                    <div>
                      <h3 className="text-lg text-black font-medium">{aula.titulo}</h3>
                      <p className="text-small text-gray-600">{aula.professor} • {aula.data}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      aula.status === 'Agendado' ? 'bg-blue-100 text-blue-800' :
                      aula.status === 'Concluído' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {aula.status}
                    </span>
                    <button 
                      onClick={() => handleVerAula(aula.id)}
                      className="btn-outline"
                    >
                      Ver detalhes
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desafios recentes */}
        <div className="section">
          <h2 className="section-title">Desafios Recentes</h2>
          <div className="space-y-3">
            {desafiosRecentes.map((desafio) => (
              <div key={desafio.id} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-lg">🏆</span>
                    </div>
                    <div>
                      <h3 className="text-lg text-black font-medium">{desafio.titulo}</h3>
                      <p className="text-small text-gray-600">{desafio.data} • {desafio.pontuacao} pontos</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      desafio.status === 'Em andamento' ? 'bg-blue-100 text-blue-800' :
                      desafio.status === 'Concluído' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {desafio.status}
                    </span>
                    <button 
                      onClick={() => handleVerDesafio(desafio.id)}
                      className="btn-outline"
                    >
                      Ver detalhes
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
