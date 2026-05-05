/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal as TerminalIcon, 
  Search, 
  Map as MapIcon, 
  ShieldAlert, 
  Users, 
  BookOpen, 
  Network, 
  ChevronRight,
  Unlock,
  Lock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { levels, characters, timelineEvents, evidenceItems } from './data';
import { cn } from '@/lib/utils';


export default function App() {
  const [currentLevelId, setCurrentLevelId] = useState(1);
  const [unlockedLevels, setUnlockedLevels] = useState([1]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [activeView, setActiveView] = useState('investigation');

  const progress = (unlockedLevels.length / levels.length) * 100;

  const handleLevelComplete = (levelId: number) => {
    if (!unlockedLevels.includes(levelId + 1) && levelId < levels.length) {
      setUnlockedLevels([...unlockedLevels, levelId + 1]);
    }
    if (levelId === levels.length) {
      setCompleted(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff0000', '#00FF41', '#00ffcc']
      });
    }
    setShowQuiz(false);
    if (levelId < levels.length) {
      setCurrentLevelId(levelId + 1);
    }
  };

  const currentLevel = levels.find(l => l.id === currentLevelId) || levels[0];

  return (
    <div className="min-h-screen bg-[#050505] text-[#00ffcc] font-mono selection:bg-primary selection:text-white flex flex-col">
      <div className="scanline" />
      
      {/* Header - Sophisticated Dark style */}
      <header className="header-gradient border-b-2 border-[#330000] px-8 py-4 flex items-center justify-between z-10 shrink-0">
        <div>
          <span className="text-[#ff0000] font-bold tracking-[3px] text-lg uppercase flex items-center gap-2">
            <TerminalIcon className="w-5 h-5" /> OPERACIÓN OBSCURITAS
          </span>
          <div className="text-[10px] text-zinc-500 font-mono mt-1">GUÍA DE INVESTIGACIÓN PEDAGÓGICA V.2.0</div>
        </div>
        
        <div className="flex flex-col items-end gap-1">
          <div className="text-[10px] text-[#ff0000] font-bold uppercase tracking-wider">
            SINCRO CON EL SERVIDOR: {Math.round(progress)}%
          </div>
          <div className="w-[300px] h-2.5 bg-[#1a1a1a] border border-[#330000] rounded-[5px] overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-[#ff0000] progress-glow shadow-[0_0_10px_#ff0000]"
            />
          </div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-[260px] border-r border-[#1a1a1a] bg-[#080808] p-5 shrink-0 flex flex-col gap-3 overflow-y-auto">
          <div 
            onClick={() => setActiveView('investigation')}
            className={cn("nav-item cursor-pointer", activeView === 'investigation' && "active")}
          >
            <Search className="w-4 h-4" /> Investigación
          </div>
          <div 
            onClick={() => setActiveView('characters')}
            className={cn("nav-item cursor-pointer", activeView === 'characters' && "active")}
          >
            <Users className="w-4 h-4" /> Archivo Sujetos
          </div>
          <div 
            onClick={() => setActiveView('evidence')}
            className={cn("nav-item cursor-pointer", activeView === 'evidence' && "active")}
          >
            <ShieldAlert className="w-4 h-4" /> Evidencia
          </div>
          <div 
            onClick={() => setActiveView('analysis')}
            className={cn("nav-item cursor-pointer", activeView === 'analysis' && "active")}
          >
            <BookOpen className="w-4 h-4" /> Temas Literarios
          </div>

          <div className="mt-auto pt-10">
            <h3 className="text-[#ff0000] text-[11px] font-bold uppercase mb-4 border-b border-[#330000] pb-2">Nodos de Sistema</h3>
            <div className="space-y-2">
              {levels.map(l => {
                const isUnlocked = unlockedLevels.includes(l.id);
                const isActive = currentLevelId === l.id && activeView === 'investigation';
                return (
                  <button
                    key={l.id}
                    disabled={!isUnlocked}
                    onClick={() => { setActiveView('investigation'); setCurrentLevelId(l.id); }}
                    className={cn(
                      "w-full px-3 py-2 text-[10px] text-left border border-[#1a1a1a] uppercase transition-all",
                      isActive ? "bg-red-500/10 border-red-500 text-red-500" :
                      isUnlocked ? "bg-white/5 hover:border-zinc-500" : "opacity-30 cursor-not-allowed"
                    )}
                  >
                    {isUnlocked ? `0${l.id} ${l.title.split(': ')[1]}` : `0${l.id} [LOCKED]`}
                  </button>
                );
              })}
            </div>
            <div className="mt-8 p-4 border border-dashed border-zinc-700 text-[11px] leading-tight">
               <strong className="text-[#ff0000] block mb-2">MISIÓN ACTUAL:</strong>
               {completed ? "Investigación culminada. Sistema asegurado." : `Localizar a Álex. Analizar evidencias en ${currentLevel.title.split(': ')[1]}.`}
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-8 relative">
           <AnimatePresence mode="wait">
              {activeView === 'investigation' && (
                completed ? <TerminalFinalReport /> : (
                  <motion.div 
                    key="investigation"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="space-y-8 max-w-4xl mx-auto"
                  >
                    {!showQuiz ? (
                      <>
                        <div className="hero-title">Expediente #0{currentLevel.id}: {currentLevel.title.split(': ')[1]}</div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                           <section className="space-y-6">
                              <div className="profile-card">
                                 <div className="avatar-missing shrink-0" />
                                 <div className="space-y-3">
                                    <h3 className="text-[#ff0000] font-black text-xl m-0 uppercase leading-none">SUJETO OBJETIVO</h3>
                                    <p className="text-[12px] text-zinc-400 leading-snug">
                                       Estado: {currentLevel.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                       <span className="tag-terminal">Desaparecido</span>
                                       <span className="tag-terminal">Gamer</span>
                                       <span className="tag-terminal">Zaragoza</span>
                                    </div>
                                 </div>
                              </div>
                              <div className="space-y-4">
                                <h4 className="text-zinc-100 uppercase text-sm border-b border-zinc-800 pb-2">Información Recuperada</h4>
                                <p className="text-zinc-400 text-sm leading-relaxed whitespace-pre-wrap">
                                   {currentLevel.content}
                                </p>
                                {currentLevel.id === 3 && <ZaragozaMap />}
                              </div>
                           </section>

                           <section className="terminal-box min-h-[400px] flex flex-col">
                              <div className="flex-1 space-y-2 font-mono">
                                 <div>{`> INICIANDO MÓDULO DE NIVEL 0${currentLevel.id}...`}</div>
                                 <div>{`> ANALIZANDO SUB-RED SUBTERRÁNEA...`}</div>
                                 <div className="text-zinc-500 text-[11px] mt-4">
                                    [ALERTA]: El sistema Obscuritas requiere validación de conocimiento literario para continuar el rastreo de paquetes.
                                 </div>
                                 <div className="p-4 border border-zinc-800 bg-zinc-950 mt-6 text-zinc-300">
                                    Identifica el elemento clave de la narrativa que permite avanzar en la búsqueda de Álex.
                                 </div>
                              </div>
                              <div className="pt-6 flex justify-between items-center border-t border-zinc-800 mt-6">
                                 <span className="text-[10px] text-zinc-600">SÍMBOLO DETECTADO: {currentLevel.id < 3 ? "REGLA_GRAFOLÓGICA" : "MEDALLÓN_GUADAÑA"}</span>
                                 <button onClick={() => setShowQuiz(true)} className="btn-hack">HACKEAR ACCESO</button>
                              </div>
                           </section>
                        </div>
                      </>
                    ) : (
                      <QuizChallenge 
                        quiz={currentLevel.quiz} 
                        onComplete={() => handleLevelComplete(currentLevelId)} 
                        levelId={currentLevelId}
                      />
                    )}
                  </motion.div>
                )
              )}

              {activeView === 'characters' && (
                <motion.div key="characters" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                   {characters.map(char => (
                     <div key={char.name} className="profile-card border-[#ff0000]/30 hover:border-[#ff0000] transition-all bg-white/5">
                        <div className="avatar-missing bg-zinc-950/50" />
                        <div className="flex-1 space-y-2">
                           <h3 className="text-lg font-black uppercase text-[#ff0000] m-0">{char.name}</h3>
                           <p className="text-[10px] bg-[#ff0000]/20 text-[#ff0000] inline-block px-2 py-0.5">{char.role}</p>
                           <p className="text-xs text-zinc-400 leading-relaxed mt-2">{char.description}</p>
                        </div>
                     </div>
                   ))}
                </motion.div>
              )}

              {activeView === 'evidence' && (
                <motion.div key="evidence" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 max-w-4xl mx-auto">
                   <EvidenceBoard />
                   <TimelineChallenge />
                </motion.div>
              )}

              {activeView === 'analysis' && (
                <motion.div key="analysis" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto">
                   <LiteraryAnalysisSection />
                </motion.div>
              )}
           </AnimatePresence>

           {/* Backdrop Symbol */}
           <svg className="obscuritas-symbol" viewBox="0 0 100 100" fill="none" stroke="#ff0000" strokeWidth="1">
              <circle cx="50" cy="50" r="40" strokeDasharray="2,2"/>
              <path d="M50 10 L50 90 M10 50 L90 50" />
              <text x="50" y="55" fontSize="6" fill="#ff0000" textAnchor="middle" fontFamily="serif">OBSCURITAS</text>
           </svg>
        </main>
      </div>

      <footer className="bg-black/50 border-t border-zinc-900 px-8 py-2 flex justify-between items-center text-[9px] uppercase tracking-[2px] text-zinc-600 z-10">
         <span>Zaragoza Police Dept // Unit: Cyber-Crimes</span>
         <span>Encryption: AES-256 Enabled</span>
         <span>© 2026 // David Lozano Garbala</span>
      </footer>
    </div>
  );
}

// --- Challenges & Sub-components ---

function ZaragozaMap() {
  const hotspots = [
    { name: "Callejón Once Esquinas", x: "45%", y: "50%", info: "Punto de entrada principal. Conexión con red romana." },
    { name: "Facultad de Letras", x: "30%", y: "40%", info: "Antiguo pozo de registro detectado por Gabriel." },
    { name: "Puente de Hierro", x: "60%", y: "30%", info: "Zona de vigilancia de Obscuritas." }
  ];

  return (
    <div className="mt-8 border border-[#ff0000]/20 rounded p-4 bg-black/40">
       <h4 className="text-[#ff0000] font-mono text-[10px] uppercase mb-4 tracking-widest flex items-center gap-2">
         <MapIcon className="w-3 h-3" /> TRACKING: RED DE TÚNELES (CAESARAUGUSTA)
       </h4>
       <div className="relative aspect-video bg-zinc-950 rounded border border-white/5 overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '15px 15px' }} />
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100">
             <path d="M10,50 Q45,55 90,50" stroke="#ff0000" fill="none" strokeWidth="0.5" strokeDasharray="1,1" />
             <path d="M45,10 V90" stroke="#ff0000" fill="none" strokeWidth="0.5" strokeDasharray="1,1" />
          </svg>
          
          {hotspots.map((h, i) => (
            <motion.div 
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.5 }}
              style={{ left: h.x, top: h.y }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
            >
              <div className="w-4 h-4 bg-[#ff0000]/40 rounded-full animate-ping absolute inset-0" />
              <div className="w-3 h-3 bg-[#ff0000] border-2 border-white rounded-full relative z-10 cursor-pointer shadow-[0_0_10px_#ff0000]" />
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-48 bg-black border border-[#ff0000] p-2 rounded text-[9px] opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none shadow-[0_0_20px_black]">
                 <p className="font-bold text-[#ff0000] uppercase mb-1">{h.name}</p>
                 <p className="text-zinc-400">{h.info}</p>
              </div>
            </motion.div>
          ))}
       </div>
    </div>
  );
}

function TimelineChallenge() {
  const [items, setItems] = useState([...timelineEvents].sort(() => Math.random() - 0.5));
  const [success, setSuccess] = useState(false);

  const moveItem = (from: number, to: number) => {
    const updated = [...items];
    const [moved] = updated.splice(from, 1);
    updated.splice(to, 0, moved);
    setItems(updated);
  };

  const checkOrder = () => {
    const isCorrect = items.every((item, i) => item.description === timelineEvents[i].description);
    if (isCorrect) {
      setSuccess(true);
      confetti({ particleCount: 80, colors: ['#ff0000'] });
    }
  };

  return (
    <Card className="bg-black border-zinc-800 p-6 shadow-none">
      <CardHeader>
        <CardTitle className="text-xl uppercase font-black text-[#ff0000] text-center flex items-center justify-center gap-2">
           RECONSTRUCCIÓN DEL HISTORIAL
        </CardTitle>
        <CardDescription className="text-center font-mono text-[10px] uppercase text-zinc-500">
          Ordena cronológicamente los eventos eliminados por la organización Obscuritas
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={item.date} className="flex gap-2">
              <div className="flex flex-col gap-1 justify-center shrink-0">
                <Button variant="ghost" size="sm" onClick={() => i > 0 && moveItem(i, i - 1)} className="h-5 w-5 p-0 text-zinc-600 hover:text-white">▲</Button>
                <Button variant="ghost" size="sm" onClick={() => i < items.length - 1 && moveItem(i, i + 1)} className="h-5 w-5 p-0 text-zinc-600 hover:text-white">▼</Button>
              </div>
              <div className="flex-1 p-3 bg-zinc-950 border border-zinc-900 rounded font-mono text-[11px] flex items-center gap-4">
                 <span className="text-[#ff0000] font-bold shrink-0">{item.date}</span>
                 <span className="text-zinc-400">{item.description}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="pt-4 flex justify-center">
          {success ? (
            <div className="bg-[#ff0000]/10 border border-[#ff0000] text-[#ff0000] text-[10px] uppercase py-2 px-6 font-bold flex items-center gap-2">
               <CheckCircle2 className="w-4 h-4" /> ARCHIVOS RECONSTRUIDOS
            </div>
          ) : (
            <Button onClick={checkOrder} className="btn-hack text-xs">
              Verificar Secuencia
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function TerminalFinalReport() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-12 py-10"
    >
      <div className="flex justify-center">
        <div className="medallion-symbol">
           <span className="text-[8px] text-black pt-2 font-bold uppercase">OBSCURITAS</span>
           <div className="scythe-icon mt-1 mx-auto" />
        </div>
      </div>

      <Card className="bg-black border-red-500 border-2 shadow-[0_0_50px_rgba(255,0,0,0.2)] max-w-3xl mx-auto">
        <CardHeader className="text-center border-b border-zinc-900 pb-8">
          <CardTitle className="text-5xl font-black text-white uppercase tracking-tighter italic">EXPEDIENTE CERRADO</CardTitle>
          <CardDescription className="text-sm font-mono uppercase text-[#00ffcc] mt-2 tracking-[5px]">Status: Case Terminated</CardDescription>
        </CardHeader>
        <CardContent className="py-12 text-center space-y-10">
           <div className="max-w-xl mx-auto space-y-6">
             <p className="font-mono text-xs leading-relaxed text-zinc-400">
               Has completado con éxito la auditoría del sistema <span className="text-[#ff0000] font-bold">Obscuritas</span>. 
               Las puertas del panteón se han cerrado para siempre. Álex Urbina y Lucía Lain han sido extraídos de las catacumbas de Caesaraugusta.
             </p>
             <p className="font-mono text-xs leading-relaxed text-zinc-400">
               La verdad sobre el Inspector Garcés y la red criminal de Arturo Ramos ha salido a la luz. El valor de la amistad ha prevalecido sobre el sadismo tecnológico.
             </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center gap-3">
                 <CheckCircle2 className="text-[#00ffcc] w-10 h-10" />
                 <span className="text-[9px] font-mono uppercase text-zinc-500 tracking-widest">Auditoría Social OK</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                 <CheckCircle2 className="text-[#00ffcc] w-10 h-10" />
                 <span className="text-[9px] font-mono uppercase text-zinc-500 tracking-widest">Identidad Expuesta</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                 <CheckCircle2 className="text-[#00ffcc] w-10 h-10" />
                 <span className="text-[9px] font-mono uppercase text-zinc-500 tracking-widest">Sujeto Rescatado</span>
              </div>
           </div>

           <Button 
            onClick={() => window.location.reload()}
            className="btn-hack mt-6"
           >
             Reiniciar Terminal
           </Button>
        </CardContent>
      </Card>
      
      <div className="text-center opacity-20 hover:opacity-100 transition-opacity">
         <p className="text-[10px] italic text-zinc-500">"El miedo es una sensación sublime... solo la muerte demuestra que se ha llegado al límite."</p>
         <p className="text-[10px] mt-2 uppercase tracking-[3px] text-[#ff0000]">Secure Terminal Log 24.0.0.1</p>
      </div>
    </motion.div>
  );
}

function QuizChallenge({ quiz, onComplete, levelId }: { quiz: any[], onComplete: () => void, levelId: number }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [isError, setIsError] = useState(false);
  const [showFeedback, setShowStatus] = useState(false);

  const currentQ = quiz[currentIdx];

  const handleAnswer = (idx: number) => {
    setSelected(idx);
    setShowStatus(true);
    if (idx === currentQ.correctAnswer) {
      setIsError(false);
      setTimeout(() => {
        if (currentIdx < quiz.length - 1) {
          setCurrentIdx(currentIdx + 1);
          setSelected(null);
          setShowStatus(false);
        } else {
          onComplete();
        }
      }, 1500);
    } else {
      setIsError(true);
      setTimeout(() => {
        setIsError(false);
        setShowStatus(false);
        setSelected(null);
      }, 1500);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto"
    >
      <Card className="bg-black border-red-500 border-2 shadow-[0_0_30px_rgba(255,0,0,0.1)]">
        <CardHeader className="border-b border-zinc-900 bg-red-500/5">
          <div className="flex justify-between items-center">
            <span className="text-[#ff0000] font-mono text-[10px] uppercase animate-pulse flex items-center gap-2">
              <AlertCircle className="w-3 h-3" /> HACKEO EN CURSO...
            </span>
            <span className="text-[10px] font-mono text-zinc-600 uppercase">Nodo {currentIdx + 1}/{quiz.length}</span>
          </div>
          <CardTitle className="text-xl font-black text-white mt-2 uppercase tracking-wide">
             VERIFICACIÓN DE SEGURIDAD
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-10 space-y-8">
          <h2 className="text-base font-bold text-center leading-relaxed text-zinc-200 uppercase tracking-tight">
            {currentQ.question}
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {currentQ.options.map((opt: string, i: number) => (
              <button
                key={i}
                disabled={showFeedback}
                onClick={() => handleAnswer(i)}
                className={cn(
                  "w-full p-4 text-left font-mono text-xs border transition-all uppercase tracking-wider",
                  selected === i ? (isError ? "bg-[#ff0000] border-[#ff0000] text-white" : "bg-[#00ffcc] border-[#00ffcc] text-black") :
                  "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-500"
                )}
              >
                [{String.fromCharCode(65 + i)}] {opt}
              </button>
            ))}
          </div>

          <div className="h-6">
            <AnimatePresence>
              {showFeedback && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={cn(
                    "text-center font-mono text-[10px] uppercase tracking-[4px] font-black",
                    isError ? "text-[#ff0000]" : "text-[#00ffcc]"
                  )}
                >
                  {isError ? "ERROR: ACCESS REVOKED" : "SUCCESS: DECRYPTING..."}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function EvidenceBoard() {
  const [activeItems, setActiveItems] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);

  const toggleItem = (id: string) => {
    if (activeItems.includes(id)) {
      setActiveItems(activeItems.filter(i => i !== id));
    } else {
      setActiveItems([...activeItems, id]);
    }
  };

  const checkSolution = () => {
    const correctIds = evidenceItems.filter(i => i.type !== 'dummy').map(i => i.id);
    const isCorrect = activeItems.length === correctIds.length && activeItems.every(i => correctIds.includes(i));
    
    if (isCorrect) {
      setSuccess(true);
      confetti({ particleCount: 50, colors: ['#00ffcc'] });
    }
  };

  return (
    <Card className="bg-black border-zinc-800 p-6 shadow-none">
      <CardHeader>
        <CardTitle className="text-xl uppercase font-black text-[#00ffcc] text-center italic">
          ANÁLISIS DE EVIDENCIAS: PERFIL
        </CardTitle>
        <CardDescription className="text-center font-mono text-[10px] uppercase text-zinc-500 tracking-widest mt-2">
          Selecciona los rasgos que unifican a las víctimas de Obscuritas
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-10">
        <div className="flex flex-wrap justify-center gap-3">
          {evidenceItems.map(item => (
            <button
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={cn(
                "px-4 py-2 text-[10px] font-mono border transition-all uppercase tracking-widest",
                activeItems.includes(item.id) 
                  ? "bg-[#00ffcc]/10 text-[#00ffcc] border-[#00ffcc] shadow-[0_0_15px_rgba(0,255,204,0.3)]" 
                  : "border-zinc-800 text-zinc-600 hover:border-zinc-500"
              )}
            >
              {item.text}
            </button>
          ))}
        </div>

        <div className="flex justify-center flex-col items-center gap-4 border-t border-zinc-900 pt-8">
           {success ? (
             <div className="flex items-center gap-2 text-[#00ffcc] font-mono text-xs animate-pulse uppercase tracking-[2px]">
                <CheckCircle2 className="w-5 h-5" /> Perfil Validado por el Sistema
             </div>
           ) : (
             <Button onClick={checkSolution} className="btn-hack text-xs">
                Inyectar Perfil
             </Button>
           )}
        </div>
      </CardContent>
    </Card>
  );
}

function LiteraryAnalysisSection() {
  const themes = [
    {
      title: "El conflicto entre el Bien y el Mal",
      description: "Representado por el contraste entre un grupo de jóvenes normales de Zaragoza y la oscura organización Obscuritas. La novela explora cómo el mal puede esconderse detrás de fachadas respetables (Arturo Ramos) y cómo el bien requiere sacrificio y unidad."
    },
    {
      title: "El valor de la amistad como motor",
      description: "Es la lealtad y el afecto hacia Álex lo que impulsa a Gabriel, Lucía y Mateo a arriesgar sus vidas. Sin esta unión, ninguno habría sobrevivido al laberinto. La amistad se presenta como el único refugio frente al horror."
    },
    {
      title: "Crítica social: Anonimato y Violencia",
      description: "David Lozano utiliza la red como un espacio donde el anonimato permite que afloren los instintos más bajos del ser humano. La organización mercantiliza el sufrimiento ajeno, criticando una sociedad que consume violencia de forma pasiva y deshumanizada."
    }
  ];

  return (
    <div className="grid grid-cols-1 gap-6">
      <Card className="bg-zinc-950 border-zinc-800 border-l-4 border-l-[#ff0000]">
        <CardHeader>
          <CardTitle className="text-xl uppercase font-black text-white italic">DIMENSIONES NARRATIVAS</CardTitle>
          <CardDescription className="font-mono text-[10px] uppercase text-zinc-500 tracking-[3px]">Análisis de Segundo Medio</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {themes.map((theme, i) => (
              <AccordionItem key={i} value={`theme-${i}`} className="border-zinc-800">
                <AccordionTrigger className="text-xs font-bold uppercase tracking-widest hover:text-[#ff0000] transition-colors py-4">
                  {theme.title}
                </AccordionTrigger>
                <AccordionContent className="text-zinc-500 leading-relaxed text-xs font-mono">
                  {theme.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
