'use client';

import React, { useState, useEffect } from 'react';

interface Usuario {
  id: number;
  nome: string;
  email: string;
  tipo: string;
}

interface Aula {
  id: number;
  titulo: string;
  professor: string;
  data: string;
  hora: string;
  local: string;
  status: string;
}

interface Desafio {
  id: number;
  titulo: string;
  descricao: string;
  categoria: string;
  nivel: string;
}

interface Ranking {
  id: number;
  nome: string;
  turma: string;
  pontos: number;
  avatar: string;
}

interface Recado {
  id: number;
  nome: string;
  mensagem: string;
  data: string;
  avatar: string;
}

export default function Home() {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [ranking, setRanking] = useState<Ranking[]>([]);
  const [recados, setRecados] = useState<Recado[]>([]);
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

    // Carregar dados da API
    const carregarDados = async () => {
      try {
        const [aulasRes, desafiosRes, rankingRes, recadosRes] = await Promise.all([
          fetch('http://localhost:3001/aulas').catch(() => null),
          fetch('http://localhost:3001/desafios').catch(() => null),
          fetch('http://localhost:3001/ranking').catch(() => null),
          fetch('http://localhost:3001/recados').catch(() => null)
        ]);

        // Verificar se as requisições foram bem-sucedidas
        if (aulasRes && aulasRes.ok) {
          const [aulasData, desafiosData, rankingData, recadosData] = await Promise.all([
            aulasRes.json(),
            desafiosRes?.ok ? desafiosRes.json() : Promise.resolve([]),
            rankingRes?.ok ? rankingRes.json() : Promise.resolve([]),
            recadosRes?.ok ? recadosRes.json() : Promise.resolve([])
          ]);

          setRanking(rankingData);
          setRecados(recadosData);
        } else {
          // Dados mockados como fallback
          setRanking([
            { id: 1, nome: "Fernanda Lopes", turma: "Ensino Médio II", pontos: 625, avatar: "😊" },
            { id: 2, nome: "Pedro Silva", turma: "Ensino Médio I", pontos: 540, avatar: "😊" }
          ]);
          setRecados([
            { id: 1, nome: "Fernanda Lopes", mensagem: "Te vejo na ginástica hj? Bj :*", data: "2025-04-25", avatar: "😊" }
          ]);
        }
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
        // Dados mockados como fallback em caso de erro
        setRanking([
          { id: 1, nome: "Fernanda Lopes", turma: "Ensino Médio II", pontos: 625, avatar: "😊" }
        ]);
        setRecados([
          { id: 1, nome: "Fernanda Lopes", mensagem: "Te vejo na ginástica hj? Bj :*", data: "2025-04-25", avatar: "😊" }
        ]);
      } finally {
        setLoading(false);
      }
    };

    carregarDados();
  }, []);


  const handleLogout = () => {
    localStorage.removeItem('usuario');
    window.location.href = '/login';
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
                // Fallback caso a imagem não carregue
                const target = e.target as HTMLImageElement;
                const fallback = target.nextElementSibling as HTMLElement;
                if (target && fallback) {
                  target.style.display = 'none';
                  fallback.style.display = 'flex';
                }
              }}
            />
            {/* Fallback caso a imagem não carregue */}
            <div className="flex items-center space-x-2" style={{display: 'none'}}>
              <span>PlayFit</span>
              <span className="text-2xl">🏃‍♂️</span>
            </div>
          </div>

          {/* Botões de filtro */}
          <div className="flex">
            <button className="btn-filter active">
              Principais esportes
            </button>
            <button className="btn-filter">
              Tutoriais de Exercícios
            </button>
            <button className="btn-filter">
              Desafios da turma
            </button>
            <button className="btn-filter">
              Mural de recados
            </button>
          </div>

          {/* Ícones de navegação */}
          <div className="nav-icons">
            <button className="nav-icon active">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </button>
            <button className="nav-icon">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
            <button className="nav-icon">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </button>
            <button className="nav-icon">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </button>
            <button className="nav-icon">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>

          {/* Avatar do usuário e informações */}
          <div className="flex items-center space-x-3">
            <div className="avatar">
              <img 
                src="/images/avatar_usuario.png" 
                alt="Avatar do usuário" 
                className="w-full h-full object-cover rounded-full"
                onError={(e) => {
                  // Fallback caso a imagem não carregue
                  const target = e.target as HTMLImageElement;
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (target && fallback) {
                    target.style.display = 'none';
                    fallback.style.display = 'flex';
                  }
                }}
              />
              {/* Fallback caso a imagem não carregue */}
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

        {/* Seção Suas aulas */}
        <div className="section">
          <h2 className="section-title">Suas aulas</h2>
          <div className="carousel-container">
            <div className="carousel">
              {/* Card 1 - Handebol */}
              <div className="card-horizontal">
                <div className="flex flex-col h-full">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">🤾‍♀️</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg text-black mb-2">Handebol</h3>
                      <p className="text-small mb-3">Professor Carlos</p>
                    </div>
                  </div>
                  <div className="flex space-x-3 mb-3">
                    <span className="status-badge status-scheduled">Handebol</span>
                    <span className="status-badge status-scheduled">Médio</span>
                  </div>
                  <p className="text-small mb-4">
                    15 Mai. - 16:00 - Quadra 3 (Presencial)
                  </p>
                  <div className="flex space-x-4 mt-auto">
                    <button className="btn-card">
                      Agendado
                    </button>
                    <button className="btn-outline">
                      Ver mais
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 2 - Ginástica */}
              <div className="card-horizontal">
                <div className="flex flex-col h-full">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">🤸‍♀️</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg text-black mb-2">Ginástica Olímpica</h3>
                      <p className="text-small mb-3">Professora Cecília</p>
                    </div>
                  </div>
                  <div className="flex space-x-3 mb-3">
                    <span className="status-badge status-scheduled">Ginástica</span>
                    <span className="status-badge status-scheduled">Avançado</span>
                  </div>
                  <p className="text-small mb-4">
                    18 Mai. - 14:00 - Ginásio 7 (Presencial)
                  </p>
                  <div className="flex space-x-4 mt-auto">
                    <button className="btn-card">
                      Agendado
                    </button>
                    <button className="btn-outline">
                      Ver mais
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 3 - Natação */}
              <div className="card-horizontal">
                <div className="flex flex-col h-full">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">🏊‍♀️</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg text-black mb-2">Natação</h3>
                      <p className="text-small mb-3">Professor Marcos</p>
                    </div>
                  </div>
                  <div className="flex space-x-3 mb-3">
                    <span className="status-badge status-scheduled">Natação</span>
                    <span className="status-badge status-scheduled">Básico</span>
                  </div>
                  <p className="text-small mb-4">
                    20 Mai. - 10:00 - Piscina 2 (Presencial)
                  </p>
                  <div className="flex space-x-4 mt-auto">
                    <button className="btn-card">
                      Agendado
                    </button>
                    <button className="btn-outline">
                      Ver mais
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 4 - Futebol */}
              <div className="card-horizontal">
                <div className="flex flex-col h-full">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">⚽</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg text-black mb-2">Futebol</h3>
                      <p className="text-small mb-3">Professor João</p>
                    </div>
                  </div>
                  <div className="flex space-x-3 mb-3">
                    <span className="status-badge status-scheduled">Futebol</span>
                    <span className="status-badge status-scheduled">Médio</span>
                  </div>
                  <p className="text-small mb-4">
                    22 Mai. - 16:00 - Campo 1 (Presencial)
                  </p>
                  <div className="flex space-x-4 mt-auto">
                    <button className="btn-card">
                      Agendado
                    </button>
                    <button className="btn-outline">
                      Ver mais
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 5 - Basquete */}
              <div className="card-horizontal">
                <div className="flex flex-col h-full">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">🏀</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg text-black mb-2">Basquete</h3>
                      <p className="text-small mb-3">Professora Ana</p>
                    </div>
                  </div>
                  <div className="flex space-x-3 mb-3">
                    <span className="status-badge status-scheduled">Basquete</span>
                    <span className="status-badge status-scheduled">Avançado</span>
                  </div>
                  <p className="text-small mb-4">
                    25 Mai. - 18:00 - Quadra 2 (Presencial)
                  </p>
                  <div className="flex space-x-4 mt-auto">
                    <button className="btn-card">
                      Agendado
                    </button>
                    <button className="btn-outline">
                      Ver mais
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 6 - Vôlei */}
              <div className="card-horizontal">
                <div className="flex flex-col h-full">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">🏐</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg text-black mb-2">Vôlei</h3>
                      <p className="text-small mb-3">Professor Pedro</p>
                    </div>
                  </div>
                  <div className="flex space-x-3 mb-3">
                    <span className="status-badge status-scheduled">Vôlei</span>
                    <span className="status-badge status-scheduled">Básico</span>
                  </div>
                  <p className="text-small mb-4">
                    28 Mai. - 15:00 - Quadra 4 (Presencial)
                  </p>
                  <div className="flex space-x-4 mt-auto">
                    <button className="btn-card">
                      Agendado
                    </button>
                    <button className="btn-outline">
                      Ver mais
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Seção Seus desafios */}
        <div className="section">
          <h2 className="section-title">Seus desafios</h2>
          <div className="carousel-container">
            <div className="carousel">
              {/* Card 1 - Set de embaixadinhas */}
              <div className="card">
                <div className="h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-4xl">⚽</span>
                </div>
                <div className="flex space-x-2 mb-3">
                  <span className="status-badge status-scheduled">Básico</span>
                  <span className="status-badge status-scheduled">Futebol</span>
                </div>
                <h3 className="text-lg text-black mb-3">Set de embaixadinhas</h3>
                <p className="text-small mb-4">
                  Mostre suas habilidades com a bola! Faça o máximo de embaixadinhas <br></br>sem deixar cair e marque pontos para sua turma. Desafio online, participe!
                </p>
                <button className="btn-card w-full">
                  Leia mais aqui
                </button>
              </div>

              {/* Card 2 - Corrida de resistência */}
              <div className="card">
                <div className="h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-4xl">🏃‍♂️</span>
                </div>
                <div className="flex space-x-2 mb-3">
                  <span className="status-badge status-scheduled">Médio</span>
                  <span className="status-badge status-scheduled">Atletismo</span>
                </div>
                <h3 className="text-lg text-black mb-3">Corrida de resistência</h3>
                <p className="text-small mb-4">
                  Teste seu fôlego e resistência! Veja quem corre <br></br>mais tempo sem parar. Desafio presencial na pista da escola.
                </p>
                <button className="btn-card w-full">
                  Leia mais aqui
                </button>
              </div>

              {/* Card 3 - Flexões em sequência */}
              <div className="card">
                <div className="h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-4xl">💪</span>
                </div>
                <div className="flex space-x-2 mb-3">
                  <span className="status-badge status-scheduled">Avançado</span>
                  <span className="status-badge status-scheduled">Musculação</span>
                </div>
                <h3 className="text-lg text-black mb-3">Flexões em sequência</h3>
                <p className="text-small mb-4">
                  Desafio de força! Faça o máximo de flexões em 1 minuto. <br></br>Grave um vídeo e compartilhe com a turma.
                </p>
                <button className="btn-card w-full">
                  Leia mais aqui
                </button>
              </div>

              {/* Card 4 - Natação livre */}
              <div className="card">
                <div className="h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-4xl">🏊‍♀️</span>
                </div>
                <div className="flex space-x-2 mb-3">
                  <span className="status-badge status-scheduled">Básico</span>
                  <span className="status-badge status-scheduled">Natação</span>
                </div>
                <h3 className="text-lg text-black mb-3">Natação livre</h3>
                <p className="text-small mb-4">
                  Nade 50 metros no estilo livre no menor tempo possível. <br></br>Desafio na piscina da escola com cronômetro.
                </p>
                <button className="btn-card w-full">
                  Leia mais aqui
                </button>
              </div>

              {/* Card 5 - Arremesso de basquete */}
              <div className="card">
                <div className="h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-4xl">🏀</span>
                </div>
                <div className="flex space-x-2 mb-3">
                  <span className="status-badge status-scheduled">Médio</span>
                  <span className="status-badge status-scheduled">Basquete</span>
                </div>
                <h3 className="text-lg text-black mb-3">Arremesso de basquete</h3>
                <p className="text-small mb-4">
                  Acerte 10 arremessos de 3 pontos em 5 minutos. <br></br>Desafio na quadra de basquete com pontuação especial.
                </p>
                <button className="btn-card w-full">
                  Leia mais aqui
                </button>
              </div>

              {/* Card 6 - Saque no vôlei */}
              <div className="card">
                <div className="h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-4xl">🏐</span>
                </div>
                <div className="flex space-x-2 mb-3">
                  <span className="status-badge status-scheduled">Avançado</span>
                  <span className="status-badge status-scheduled">Vôlei</span>
                </div>
                <h3 className="text-lg text-black mb-3">Saque no vôlei</h3>
                <p className="text-small mb-4">
                  Faça 15 saques válidos consecutivos por cima da rede. <br></br>Desafio técnico para aperfeiçoar o fundamento.
                </p>
                <button className="btn-card w-full">
                  Leia mais aqui
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Grid inferior */}
        <div className="grid-3-cols">
          {/* Ranking */}
          <div className="card">
            <h3 className="section-title">Ranking</h3>
            <div className="space-y-3">
              {ranking.map((item) => (
                <div key={item.id} className="ranking-item flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-sm">😊</span>
                  </div>
                  <div>
                    <h4 className="text-sm text-black">{item.nome}</h4>
                    <p className="text-small">{item.turma} - {item.pontos} pontos</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Agenda de práticas */}
          <div className="card">
            <h3 className="section-title">Agenda de práticas</h3>
            <div className="grid grid-cols-7 gap-2 text-center mb-4">
              <div className="text-xs text-gray-600 py-2">Seg</div>
              <div className="text-xs text-gray-600 py-2">Ter</div>
              <div className="text-xs text-gray-600 py-2">Qua</div>
              <div className="text-xs text-gray-600 py-2">Qui</div>
              <div className="text-xs text-gray-600 py-2">Sex</div>
              <div className="text-xs text-gray-600 py-2">Sab</div>
              <div className="text-xs text-gray-600 py-2">Dom</div>
              
              <div className="date-item text-gray-600">22</div>
              <div className="date-item active">23</div>
              <div className="date-item text-gray-600">24</div>
              <div className="date-item active">25</div>
              <div className="date-item text-gray-600">26</div>
              <div className="date-item text-gray-600">27</div>
              <div className="date-item text-gray-600">28</div>
            </div>
            <a href="#" className="link-primary text-right block">Ver tudo</a>
          </div>

          {/* Mural de recados */}
          <div className="card">
            <h3 className="section-title">Mural de recados</h3>
            <div className="space-y-3">
              {recados.map((recado) => (
                <div key={recado.id} className="message-item flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-sm">{recado.avatar}</span>
                  </div>
                  <div>
                    <h4 className="text-sm text-black">{recado.nome}</h4>
                    <p className="text-small">{recado.mensagem}</p>
                    <p className="text-small text-gray-500">{recado.data}</p>
                  </div>
                </div>
              ))}
              <a href="#" className="link-primary text-right block">Ver tudo</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}