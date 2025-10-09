'use client';

import React, { useState, useEffect } from 'react';
import NavigationIcons from '../components/NavigationIcons';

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
  const [aulasScrollState, setAulasScrollState] = useState({ canScrollLeft: false, canScrollRight: true });
  const [desafiosScrollState, setDesafiosScrollState] = useState({ canScrollLeft: false, canScrollRight: true });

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
            { id: 1, nome: "Alice Campos", turma: "Ensino Médio II", pontos: 1250, avatar: "😊" },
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
          { id: 1, nome: "Alice Campos", turma: "Ensino Médio II", pontos: 1250, avatar: "😊" }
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

  // Inicializar estado dos indicadores após o carregamento
  useEffect(() => {
    if (!loading) {
      // Aguardar um pouco para garantir que o DOM foi renderizado
      setTimeout(() => {
        const aulasCarousel = document.getElementById('aulas-carousel');
        const desafiosCarousel = document.getElementById('desafios-carousel');
        
        console.log('=== INICIALIZAÇÃO DOS CARROSSÉIS ===');
        console.log('Aulas carousel:', aulasCarousel);
        console.log('Desafios carousel:', desafiosCarousel);
        
        if (aulasCarousel) {
          console.log('Aulas - ScrollWidth:', aulasCarousel.scrollWidth, 'ClientWidth:', aulasCarousel.clientWidth);
          // Remover classes CSS e aplicar estilos inline
          const containerWidth = aulasCarousel.parentElement?.clientWidth || 800;
          aulasCarousel.className = '';
          aulasCarousel.style.cssText = `
            width: ${containerWidth}px !important;
            max-width: ${containerWidth}px !important;
            overflow-x: auto !important;
            display: flex !important;
            flex-wrap: nowrap !important;
            scroll-behavior: smooth !important;
            padding: 0.5rem 0 !important;
            position: relative !important;
            box-sizing: border-box !important;
          `;
          
          // Remover classes dos cards
          const cards = aulasCarousel.querySelectorAll('.card-horizontal, .card');
          cards.forEach((card: any) => {
            card.className = '';
            card.style.cssText = `
              flex: 0 0 350px !important;
              width: 350px !important;
              min-width: 350px !important;
              max-width: 350px !important;
              margin-right: 2rem !important;
              margin-left: 0.5rem !important;
              margin-top: 0.5rem !important;
              margin-bottom: 0.5rem !important;
              padding: 1rem !important;
              background-color: #FFFFFF !important;
              border-radius: 16px !important;
              box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1) !important;
              border: 1px solid #E5E7EB !important;
              border-right: 2px solid #D1D5DB !important;
              box-sizing: border-box !important;
              display: block !important;
            `;
          });
          
          aulasCarousel.offsetHeight; // Força reflow
          console.log('Aulas após forçar - ScrollWidth:', aulasCarousel.scrollWidth, 'ClientWidth:', aulasCarousel.clientWidth);
          updateScrollState(aulasCarousel, setAulasScrollState);
        }
        if (desafiosCarousel) {
          console.log('Desafios - ScrollWidth:', desafiosCarousel.scrollWidth, 'ClientWidth:', desafiosCarousel.clientWidth);
          // Remover classes CSS e aplicar estilos inline
          const containerWidth = desafiosCarousel.parentElement?.clientWidth || 800;
          desafiosCarousel.className = '';
          desafiosCarousel.style.cssText = `
            width: ${containerWidth}px !important;
            max-width: ${containerWidth}px !important;
            overflow-x: auto !important;
            display: flex !important;
            flex-wrap: nowrap !important;
            scroll-behavior: smooth !important;
            padding: 0.5rem 0 !important;
            position: relative !important;
            box-sizing: border-box !important;
          `;
          
          // Remover classes dos cards
          const cards = desafiosCarousel.querySelectorAll('.card-horizontal, .card');
          cards.forEach((card: any) => {
            card.className = '';
            card.style.cssText = `
              flex: 0 0 350px !important;
              width: 350px !important;
              min-width: 350px !important;
              max-width: 350px !important;
              margin-right: 2rem !important;
              margin-left: 0.5rem !important;
              margin-top: 0.5rem !important;
              margin-bottom: 0.5rem !important;
              padding: 1rem !important;
              background-color: #FFFFFF !important;
              border-radius: 16px !important;
              box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1) !important;
              border: 1px solid #E5E7EB !important;
              border-right: 2px solid #D1D5DB !important;
              box-sizing: border-box !important;
              display: block !important;
            `;
          });
          
          desafiosCarousel.offsetHeight; // Força reflow
          console.log('Desafios após forçar - ScrollWidth:', desafiosCarousel.scrollWidth, 'ClientWidth:', desafiosCarousel.clientWidth);
          updateScrollState(desafiosCarousel, setDesafiosScrollState);
        }
      }, 500);
    }
  }, [loading]);


  const handleLogout = () => {
    localStorage.removeItem('usuario');
    window.location.href = '/login';
  };

  const updateScrollState = (carousel: HTMLElement, setScrollState: React.Dispatch<React.SetStateAction<{canScrollLeft: boolean, canScrollRight: boolean}>>) => {
    const { scrollLeft, scrollWidth, clientWidth } = carousel;
    const canScrollLeft = scrollLeft > 10; // Margem de 10px para permitir retorno
    const canScrollRight = scrollLeft < scrollWidth - clientWidth - 10; // Margem de 10px para permitir avanço
    setScrollState({ canScrollLeft, canScrollRight });
  };

  const handleScroll = (carouselId: string, setScrollState: React.Dispatch<React.SetStateAction<{canScrollLeft: boolean, canScrollRight: boolean}>>) => {
    const carousel = document.getElementById(carouselId);
    if (carousel) {
      updateScrollState(carousel, setScrollState);
    }
  };

  const scrollCarousel = (carouselId: string, direction: 'left' | 'right', setScrollState: React.Dispatch<React.SetStateAction<{canScrollLeft: boolean, canScrollRight: boolean}>>) => {
    const carousel = document.getElementById(carouselId);
    console.log('=== DEBUG SCROLL ===');
    console.log('Carousel ID:', carouselId);
    console.log('Elemento encontrado:', carousel);
    
    if (carousel) {
      const scrollAmount = 320;
      console.log('Scroll atual ANTES:', carousel.scrollLeft);
      console.log('ScrollWidth:', carousel.scrollWidth);
      console.log('ClientWidth:', carousel.clientWidth);
      console.log('Pode rolar?', carousel.scrollWidth > carousel.clientWidth);
      
      // Verificar se há overflow
      if (carousel.scrollWidth <= carousel.clientWidth) {
        console.log('❌ PROBLEMA: Não há overflow para rolar!');
        console.log('Largura total dos cards:', carousel.scrollWidth);
        console.log('Largura do container:', carousel.clientWidth);
        
        // Forçar largura fixa do container para criar overflow
        const containerWidth = carousel.parentElement?.clientWidth || 800;
        
        // Remover todas as classes CSS e aplicar estilos inline
        carousel.className = '';
        carousel.style.cssText = `
          width: ${containerWidth}px !important;
          max-width: ${containerWidth}px !important;
          overflow-x: auto !important;
          display: flex !important;
          flex-wrap: nowrap !important;
          scroll-behavior: smooth !important;
          padding: 0.5rem 0 !important;
          position: relative !important;
          box-sizing: border-box !important;
        `;
        
        // Forçar largura dos cards e remover classes
        const cards = carousel.querySelectorAll('.card-horizontal, .card');
        cards.forEach((card: any) => {
          card.className = '';
          card.style.cssText = `
            flex: 0 0 350px !important;
            width: 350px !important;
            min-width: 350px !important;
            max-width: 350px !important;
            margin-right: 2rem !important;
            margin-left: 0.5rem !important;
            margin-top: 0.5rem !important;
            margin-bottom: 0.5rem !important;
            padding: 1rem !important;
            background-color: #FFFFFF !important;
            border-radius: 16px !important;
            box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1) !important;
            border: 1px solid #E5E7EB !important;
            border-right: 2px solid #D1D5DB !important;
            box-sizing: border-box !important;
            display: block !important;
          `;
        });
        
        console.log('Container width forçado para:', containerWidth);
        
        // Forçar recálculo do layout
        carousel.offsetHeight; // Força reflow
        
        // Aguardar e verificar novamente
        setTimeout(() => {
          console.log('Após forçar layout - ScrollWidth:', carousel.scrollWidth, 'ClientWidth:', carousel.clientWidth);
          
          // Se ainda não há overflow, forçar scroll direto
          if (carousel.scrollWidth > carousel.clientWidth) {
            console.log('✅ Agora há overflow! Tentando rolar...');
            if (direction === 'left') {
              carousel.scrollLeft = Math.max(0, carousel.scrollLeft - scrollAmount);
            } else {
              carousel.scrollLeft = Math.min(carousel.scrollWidth - carousel.clientWidth, carousel.scrollLeft + scrollAmount);
            }
            updateScrollState(carousel, setScrollState);
          } else {
            console.log('❌ Ainda não há overflow após forçar layout');
            console.log('Número de cards:', cards.length);
            console.log('Largura estimada:', cards.length * 365); // 350px + 15px margin
            
            // Forçar scroll mesmo sem overflow (para teste)
            console.log('🔄 Forçando scroll mesmo sem overflow...');
            if (direction === 'left') {
              carousel.scrollLeft = Math.max(0, carousel.scrollLeft - scrollAmount);
            } else {
              carousel.scrollLeft = carousel.scrollLeft + scrollAmount;
            }
            updateScrollState(carousel, setScrollState);
          }
        }, 200);
        return;
      }
      
      if (direction === 'left') {
        console.log('⬅️ Rolando para ESQUERDA');
        carousel.scrollLeft = Math.max(0, carousel.scrollLeft - scrollAmount);
      } else {
        console.log('➡️ Rolando para DIREITA');
        carousel.scrollLeft = Math.min(carousel.scrollWidth - carousel.clientWidth, carousel.scrollLeft + scrollAmount);
      }
      
      // Verificar scroll após um delay
      setTimeout(() => {
        console.log('Scroll atual DEPOIS:', carousel.scrollLeft);
        updateScrollState(carousel, setScrollState);
      }, 100);
    } else {
      console.error('❌ Carrossel não encontrado:', carouselId);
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


          {/* Ícones de navegação */}
          <NavigationIcons activeIcon="home" />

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
               className="relative p-2 text-gray-600 hover:text-red-500 transition-colors flex items-center justify-center"
               title="Sair"
             >
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
               </svg>
             </button>
          </div>
        </div>
      </header>

      <div className="page-content">

        {/* Seção Suas aulas */}
        <div className="section">
          <h2 className="section-title">Suas aulas</h2>
          <div className="carousel-container">
            <div 
              className={`carousel-indicator carousel-indicator-left ${!aulasScrollState.canScrollLeft ? 'hidden' : ''}`}
              onClick={() => scrollCarousel('aulas-carousel', 'left', setAulasScrollState)}
              title="Rolar para esquerda"
            ></div>
            <div 
              className={`carousel-indicator carousel-indicator-right ${!aulasScrollState.canScrollRight ? 'hidden' : ''}`}
              onClick={() => scrollCarousel('aulas-carousel', 'right', setAulasScrollState)}
              title="Rolar para direita"
            ></div>
            <button 
              className="carousel-nav carousel-nav-left"
              onClick={() => scrollCarousel('aulas-carousel', 'left', setAulasScrollState)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              className="carousel-nav carousel-nav-right"
              onClick={() => scrollCarousel('aulas-carousel', 'right', setAulasScrollState)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div 
              id="aulas-carousel"
              className="carousel"
              onScroll={() => handleScroll('aulas-carousel', setAulasScrollState)}
            >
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
                    <button 
                      className="btn-outline"
                      onClick={() => window.location.href = '/aula-detalhes'}
                    >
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
                    <button 
                      className="btn-outline"
                      onClick={() => window.location.href = '/aula-detalhes'}
                    >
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
                    <button 
                      className="btn-outline"
                      onClick={() => window.location.href = '/aula-detalhes'}
                    >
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
                    <button 
                      className="btn-outline"
                      onClick={() => window.location.href = '/aula-detalhes'}
                    >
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
                    <button 
                      className="btn-outline"
                      onClick={() => window.location.href = '/aula-detalhes'}
                    >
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
                    <button 
                      className="btn-outline"
                      onClick={() => window.location.href = '/aula-detalhes'}
                    >
                      Ver mais
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 7 - Tênis */}
              <div className="card-horizontal">
                <div className="flex flex-col h-full">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">🎾</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg text-black mb-2">Tênis</h3>
                      <p className="text-small mb-3">Professora Maria</p>
                    </div>
                  </div>
                  <div className="flex space-x-3 mb-3">
                    <span className="status-badge status-scheduled">Tênis</span>
                    <span className="status-badge status-scheduled">Intermediário</span>
                  </div>
                  <p className="text-small mb-4">
                    30 Mai. - 16:30 - Quadra 5 (Presencial)
                  </p>
                  <div className="flex space-x-4 mt-auto">
                    <button className="btn-card">
                      Agendado
                    </button>
                    <button 
                      className="btn-outline"
                      onClick={() => window.location.href = '/aula-detalhes'}
                    >
                      Ver mais
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 8 - Atletismo */}
              <div className="card-horizontal">
                <div className="flex flex-col h-full">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">🏃‍♀️</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg text-black mb-2">Atletismo</h3>
                      <p className="text-small mb-3">Professor Roberto</p>
                    </div>
                  </div>
                  <div className="flex space-x-3 mb-3">
                    <span className="status-badge status-scheduled">Atletismo</span>
                    <span className="status-badge status-scheduled">Avançado</span>
                  </div>
                  <p className="text-small mb-4">
                    02 Jun. - 07:00 - Pista de Atletismo (Presencial)
                  </p>
                  <div className="flex space-x-4 mt-auto">
                    <button className="btn-card">
                      Agendado
                    </button>
                    <button 
                      className="btn-outline"
                      onClick={() => window.location.href = '/aula-detalhes'}
                    >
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
            <div 
              className={`carousel-indicator carousel-indicator-left ${!desafiosScrollState.canScrollLeft ? 'hidden' : ''}`}
              onClick={() => scrollCarousel('desafios-carousel', 'left', setDesafiosScrollState)}
              title="Rolar para esquerda"
            ></div>
            <div 
              className={`carousel-indicator carousel-indicator-right ${!desafiosScrollState.canScrollRight ? 'hidden' : ''}`}
              onClick={() => scrollCarousel('desafios-carousel', 'right', setDesafiosScrollState)}
              title="Rolar para direita"
            ></div>
            <button 
              className="carousel-nav carousel-nav-left"
              onClick={() => scrollCarousel('desafios-carousel', 'left', setDesafiosScrollState)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              className="carousel-nav carousel-nav-right"
              onClick={() => scrollCarousel('desafios-carousel', 'right', setDesafiosScrollState)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <div 
              id="desafios-carousel"
              className="carousel"
              onScroll={() => handleScroll('desafios-carousel', setDesafiosScrollState)}
            >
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
                  Mostre suas habilidades com a bola! Faça o máximo de embaixadinhas sem deixar cair e marque pontos para sua turma. Desafio online, participe!
                </p>
                <button 
                  className="btn-card w-full"
                  onClick={() => window.location.href = '/desafio-detalhes'}
                >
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
                <button 
                  className="btn-card w-full"
                  onClick={() => window.location.href = '/desafio-detalhes'}
                >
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
                <button 
                  className="btn-card w-full"
                  onClick={() => window.location.href = '/desafio-detalhes'}
                >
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
                <button 
                  className="btn-card w-full"
                  onClick={() => window.location.href = '/desafio-detalhes'}
                >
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
                <button 
                  className="btn-card w-full"
                  onClick={() => window.location.href = '/desafio-detalhes'}
                >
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
                <button 
                  className="btn-card w-full"
                  onClick={() => window.location.href = '/desafio-detalhes'}
                >
                  Leia mais aqui
                </button>
              </div>

              {/* Card 7 - Salto em altura */}
              <div className="card">
                <div className="h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-4xl">🤸‍♂️</span>
                </div>
                <div className="flex space-x-2 mb-3">
                  <span className="status-badge status-scheduled">Médio</span>
                  <span className="status-badge status-scheduled">Atletismo</span>
                </div>
                <h3 className="text-lg text-black mb-3">Salto em altura</h3>
                <p className="text-small mb-4">
                  Salte a maior altura possível sem derrubar a barra. <br></br>Desafio de técnica e força.
                </p>
                <button 
                  className="btn-card w-full"
                  onClick={() => window.location.href = '/desafio-detalhes'}
                >
                  Leia mais aqui
                </button>
              </div>

              {/* Card 8 - Arremesso de peso */}
              <div className="card">
                <div className="h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-4xl">🏋️‍♀️</span>
                </div>
                <div className="flex space-x-2 mb-3">
                  <span className="status-badge status-scheduled">Avançado</span>
                  <span className="status-badge status-scheduled">Atletismo</span>
                </div>
                <h3 className="text-lg text-black mb-3">Arremesso de peso</h3>
                <p className="text-small mb-4">
                  Arremesse o peso o mais longe possível. <br></br>Desafio de força e técnica.
                </p>
                <button 
                  className="btn-card w-full"
                  onClick={() => window.location.href = '/desafio-detalhes'}
                >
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
             <button 
               onClick={() => window.location.href = '/ranking'}
               className="link-primary text-right block mt-4"
             >
               Ver tudo
             </button>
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
            <button 
              onClick={() => window.location.href = '/agenda'}
              className="link-primary text-right block"
            >
              Ver tudo
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}