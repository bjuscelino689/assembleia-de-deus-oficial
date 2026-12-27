import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../utils/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'full';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'compact' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      {variant === 'full' ? (
        <button
          type="button"
          onClick={handleClick}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-black p-4 rounded-2xl text-xs uppercase tracking-wider shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2.5 active:scale-95 transition-all cursor-pointer"
        >
          <img
            src="/pwa-192x192.png"
            alt="Ícone AD Nacional"
            referrerPolicy="no-referrer"
            className="w-6 h-6 rounded-lg shadow-sm border border-white/30"
          />
          <Download size={16} />
          <span>{isInstallable ? 'Instalar Aplicativo no Celular' : 'Como Instalar com o Novo Ícone'}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="p-1.5 sm:px-2.5 sm:py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-md shadow-purple-500/20 active:scale-95 transition-all shrink-0 cursor-pointer"
          title="Instalar aplicativo no celular"
        >
          <Download size={14} />
          <span className="hidden md:inline">Instalar</span>
        </button>
      )}

      {showGuide && (
        <div className="fixed inset-0 z-[150] bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl border border-slate-100 dark:border-zinc-800 space-y-4 relative">
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white bg-slate-100 dark:bg-zinc-800 rounded-full cursor-pointer"
              aria-label="Fechar"
            >
              <X size={16} />
            </button>

            <div className="flex flex-col items-center text-center gap-2">
              <img
                src="/pwa-192x192.png"
                alt="Ícone do aplicativo AD Nacional"
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-[1.5rem] shadow-lg border border-purple-200 dark:border-purple-800"
              />
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                Instalar AD Nacional
              </h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Instale o aplicativo na tela inicial com o ícone da estrela roxa e da igreja, sem o ícone do Chrome.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-zinc-800/70 p-4 rounded-2xl text-xs text-slate-700 dark:text-zinc-200 space-y-2.5 leading-relaxed">
              {isIOS ? (
                <>
                  <div className="flex items-center gap-2 font-black text-purple-700 dark:text-purple-400">
                    <Smartphone size={15} />
                    <span>No iPhone / iPad (Safari):</span>
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5">
                    <li>Toque no ícone <strong>Compartilhar</strong> na barra do Safari.</li>
                    <li>Role e toque em <strong>Adicionar à Tela de Início</strong>.</li>
                    <li>Confirme tocando em <strong>Adicionar</strong>.</li>
                  </ol>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 font-black text-purple-700 dark:text-purple-400">
                    <Smartphone size={15} />
                    <span>No Android (Chrome):</span>
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5">
                    <li>Se já tiver o atalho antigo com o ícone do Chrome, <strong>remova-o</strong> da tela inicial.</li>
                    <li>Toque nos <strong>3 pontinhos</strong> no canto superior direito do Chrome.</li>
                    <li>Escolha <strong>Instalar aplicativo</strong> (ou <em>Adicionar à tela inicial</em>).</li>
                    <li>Confirme em <strong>Instalar</strong> para aparecer apenas o ícone da estrela e da igreja.</li>
                  </ol>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-black uppercase tracking-wider cursor-pointer"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </>
  );
};
