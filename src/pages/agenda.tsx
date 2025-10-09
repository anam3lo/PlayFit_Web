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

interface AulaAgendada {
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
  emoji: string;
  cor: string;
  dataCompleta: string; // Para ordenação
}

export default function Agenda() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [aulas, setAulas] = useState<AulaAgendada[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtroCategoria, setFiltroCategoria] = useState<string>('todas');
  const [filtroStatus, setFiltroStatus] = useState<string>('todas');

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

    // Carregar dados das aulas agendadas
    const carregarAulas = () => {
      try {
        // Dados mockados das aulas agendadas
        const aulasData: AulaAgendada[] = [
          {
            id: 1,
            titulo: "Handebol",
            professor: "Professor Carlos",
            data: "15 Mai. 2025",
            hora: "16:00",
            local: "Quadra 3 (Presencial)",
            status: "Agendado",
            categoria: "Handebol",
            nivel: "Médio",
            duracao: "90 min",
            emoji: "🤾‍♀️",
            cor: "bg-blue-100",
            dataCompleta: "2025-05-15"
          },
          {
            id: 2,
            titulo: "Ginástica Olímpica",
            professor: "Professora Cecília",
            data: "18 Mai. 2025",
            hora: "14:00",
            local: "Ginásio 7 (Presencial)",
            status: "Agendado",
            categoria: "Ginástica",
            nivel: "Avançado",
            duracao: "90 min",
            emoji: "🤸‍♀️",
            cor: "bg-pink-100",
            dataCompleta: "2025-05-18"
          },
          {
            id: 3,
            titulo: "Natação",
            professor: "Professor Marcos",
            data: "20 Mai. 2025",
            hora: "10:00",
            local: "Piscina 2 (Presencial)",
            status: "Agendado",
            categoria: "Natação",
            nivel: "Básico",
            duracao: "60 min",
            emoji: "🏊‍♀️",
            cor: "bg-blue-200",
            dataCompleta: "2025-05-20"
          },
          {
            id: 4,
            titulo: "Futebol",
            professor: "Professor João",
            data: "22 Mai. 2025",
            hora: "16:00",
            local: "Campo 1 (Presencial)",
            status: "Agendado",
            categoria: "Futebol",
            nivel: "Médio",
            duracao: "90 min",
            emoji: "⚽",
            cor: "bg-green-100",
            dataCompleta: "2025-05-22"
          },
          {
            id: 5,
            titulo: "Basquete",
            professor: "Professora Ana",
            data: "25 Mai. 2025",
            hora: "18:00",
            local: "Quadra 2 (Presencial)",
            status: "Agendado",
            categoria: "Basquete",
            nivel: "Avançado",
            duracao: "90 min",
            emoji: "🏀",
            cor: "bg-orange-100",
            dataCompleta: "2025-05-25"
          },
          {
            id: 6,
            titulo: "Vôlei",
            professor: "Professor Pedro",
            data: "28 Mai. 2025",
            hora: "15:00",
            local: "Quadra 4 (Presencial)",
            status: "Agendado",
            categoria: "Vôlei",
            nivel: "Básico",
            duracao: "90 min",
            emoji: "🏐",
            cor: "bg-yellow-100",
            dataCompleta: "2025-05-28"
          }
        ];

        setAulas(aulasData);
      } catch (error) {
        console.error('Erro ao carregar dados das aulas:', error);
      } finally {
        setLoading(false);
      }
    };

    carregarAulas();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('usuario');
    window.location.href = '/login';
  };

  const handleVoltar = () => {
    router.back();
  };

  const handleVerDetalhes = (aulaId: number) => {
    window.location.href = `/aula-detalhes?id=${aulaId}`;
  };

  // Filtrar aulas baseado nos filtros selecionados
  const aulasFiltradas = aulas.filter(aula => {
    const categoriaMatch = filtroCategoria === 'todas' || aula.categoria === filtroCategoria;
    const statusMatch = filtroStatus === 'todas' || aula.status === filtroStatus;
    return categoriaMatch && statusMatch;
  });

  // Obter categorias únicas para o filtro
  const categorias = ['todas', ...Array.from(new Set(aulas.map(aula => aula.categoria)))];
  const status = ['todas', ...Array.from(new Set(aulas.map(aula => aula.status)))];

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
        {/* Título da página */}
        <div className="section">
          <h1 className="section-title">Minha Agenda</h1>
          <p className="text-secondary">Acompanhe todas as suas aulas agendadas</p>
        </div>

        {/* Filtros */}
        <div className="section">
          <div className="card">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Filtro por categoria */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filtrar por categoria:
                </label>
                <select
                  value={filtroCategoria}
                  onChange={(e) => setFiltroCategoria(e.target.value)}
                  className="input-field"
                >
                  {categorias.map(categoria => (
                    <option key={categoria} value={categoria}>
                      {categoria === 'todas' ? 'Todas as categorias' : categoria}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filtro por status */}
              <div>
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
                      {stat === 'todas' ? 'Todos os status' : stat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de aulas */}
        <div className="section">
          <h2 className="section-title">
            Aulas Agendadas ({aulasFiltradas.length})
          </h2>
          
          {aulasFiltradas.length === 0 ? (
            <div className="card text-center py-8">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-lg text-black mb-2">Nenhuma aula encontrada</h3>
              <p className="text-small">
                {filtroCategoria !== 'todas' || filtroStatus !== 'todas' 
                  ? 'Tente ajustar os filtros para ver mais aulas.'
                  : 'Você ainda não possui aulas agendadas.'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {aulasFiltradas.map((aula) => (
                <div key={aula.id} className="card">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 ${aula.cor} rounded-full flex items-center justify-center flex-shrink-0`}>
                      <span className="text-lg">{aula.emoji}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg text-black mb-1">{aula.titulo}</h3>
                          <p className="text-small mb-2">{aula.professor}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-black">{aula.data}</p>
                          <p className="text-small">{aula.hora}</p>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2 mb-3">
                        <span className="status-badge status-scheduled">{aula.categoria}</span>
                        <span className="status-badge status-scheduled">{aula.nivel}</span>
                        <span className="status-badge status-scheduled">{aula.duracao}</span>
                      </div>
                      
                      <p className="text-small mb-4">{aula.local}</p>
                      
                      <div className="flex space-x-3">
                        <button 
                          onClick={() => handleVerDetalhes(aula.id)}
                          className="btn-outline"
                        >
                          Ver detalhes
                        </button>
                        <button className="btn-card">
                          {aula.status}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Resumo da agenda */}
        <div className="section">
          <div className="grid-3-cols">
            <div className="card text-center">
              <div className="text-2xl mb-2">📚</div>
              <h3 className="text-lg text-black mb-1">Total de Aulas</h3>
              <p className="text-2xl font-bold text-red-500">{aulas.length}</p>
            </div>
            
            <div className="card text-center">
              <div className="text-2xl mb-2">✅</div>
              <h3 className="text-lg text-black mb-1">Agendadas</h3>
              <p className="text-2xl font-bold text-green-500">
                {aulas.filter(aula => aula.status === 'Agendado').length}
              </p>
            </div>
            
            <div className="card text-center">
              <div className="text-2xl mb-2">🏆</div>
              <h3 className="text-lg text-black mb-1">Categorias</h3>
              <p className="text-2xl font-bold text-blue-500">
                {new Set(aulas.map(aula => aula.categoria)).size}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
