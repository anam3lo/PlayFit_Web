'use client';

import React from 'react';
import PlayFitImage from '../components/PlayFitImage';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container-main">
      <div className="container-content">
        {/* Logo / Título */}
        <h1 className="title-main">
          PlayFit
        </h1>
        
        {/* Ilustração PlayFit */}
        <div className="h-[150px] mb-4 flex items-center justify-center">
          <PlayFitImage
            src="/images/PlayFit_Icons_Login.png"
            alt="PlayFit Icons - Movimente-se, aprenda, conquiste!"
            maxHeight="150px"
            fallback={
              <div className="h-[150px] bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xl">😊</span>
                  </div>
                  <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="text-yellow-800 text-xl">⭐</span>
                  </div>
                  <div className="w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center">
                    <span className="text-pink-800 text-xl">🌸</span>
                  </div>
                </div>
              </div>
            }
          />
        </div>
        
        {/* Linha horizontal */}
        <div className="w-full h-px bg-gray-300 mb-4"></div>
        
        {/* Texto principal */}
        <p className="subtitle">
          Movimente–se, aprenda, conquiste! PlayFit com você.
        </p>
        
        {/* Texto secundário */}
        <p className="text-secondary">
          Conectando alunos e professores através do movimento.
        </p>
        
        {/* Botões */}
        <div className="mb-6">
          {/* Botão vermelho - Logar como aluno */}
          <button 
            className="btn-primary"
            onClick={() => window.location.href = '/login'}
          >
            Logar como aluno
          </button>
          
          {/* Botão azul - Logar como professor */}
          <button 
            className="btn-secondary"
            onClick={() => window.location.href = '/login'}
          >
            Logar como professor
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