import React from 'react';
import { ProjectItem } from '../types';
import { X, Play, Code2, Layers, CheckCircle2, Terminal, ArrowRight, Cpu, Zap, RefreshCw } from 'lucide-react';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = React.useState<'overview' | 'simulation' | 'architecture'>('overview');
  const [simStep, setSimStep] = React.useState(0);
  const [simLogs, setSimLogs] = React.useState<string[]>([]);
  const [isSimulating, setIsSimulating] = React.useState(false);

  if (!project) return null;

  const runSimulation = () => {
    setIsSimulating(true);
    setSimStep(1);
    setSimLogs([`[0.00s] Initializing ${project.title} execution pipeline...`]);

    if (project.id === 'proj-1') {
      setTimeout(() => {
        setSimStep(2);
        setSimLogs((prev) => [
          ...prev,
          '[0.45s] Triage Agent parsed symptoms: "acute chest pressure + dyspnea"'
        ]);
      }, 700);

      setTimeout(() => {
        setSimStep(3);
        setSimLogs((prev) => [
          ...prev,
          '[1.12s] Redis Pub/Sub dispatched to Cardiology Agent & Radiology Agent in parallel',
          '[1.84s] Cardiology Agent: STEMI risk 12%, Non-cardiac etiology favored',
          '[2.15s] Radiology Agent: Verified normal pulmonary vascularity'
        ]);
      }, 1600);

      setTimeout(() => {
        setSimStep(4);
        setSimLogs((prev) => [
          ...prev,
          '[2.68s] Synthesis Agent formulated consensus differential report. Latency: 2.68s (Target < 3.0s).'
        ]);
        setIsSimulating(false);
      }, 2500);
    } else if (project.id === 'proj-2') {
      setTimeout(() => {
        setSimStep(2);
        setSimLogs((prev) => [
          ...prev,
          '[0.10s] WebSocket paired with Opponent (Player 2). Round objective: Jailbreak Defense'
        ]);
      }, 600);

      setTimeout(() => {
        setSimStep(3);
        setSimLogs((prev) => [
          ...prev,
          '[0.85s] Opponent submitted adversarial injection string...',
          '[1.20s] Defense filter evaluated prompt: Sanitized token match 100%'
        ]);
      }, 1400);

      setTimeout(() => {
        setSimStep(4);
        setSimLogs((prev) => [
          ...prev,
          '[1.95s] Judge model awarded score: 98/100. Match victory confirmed (+24 ELO).'
        ]);
        setIsSimulating(false);
      }, 2200);
    } else {
      setTimeout(() => {
        setSimStep(2);
        setSimLogs((prev) => [
          ...prev,
          '[0.15s] Incoming flash-sale burst: 450 concurrent requests for VIP Stage tickets'
        ]);
      }, 600);

      setTimeout(() => {
        setSimStep(3);
        setSimLogs((prev) => [
          ...prev,
          '[0.45s] Redis distributed lock acquired. Idempotency key verified.',
          '[0.85s] Stripe payment webhook captured. Seat inventory decremented.'
        ]);
      }, 1400);

      setTimeout(() => {
        setSimStep(4);
        setSimLogs((prev) => [
          ...prev,
          '[1.20s] QR pass generated & organizer dashboard socket updated in 380ms.'
        ]);
        setIsSimulating(false);
      }, 2100);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#1c1b1b] border border-[#ffc16c]/40 rounded-lg shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#514536]/40 bg-[#131313] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#ffc16c] font-bold px-2 py-0.5 bg-[#ffc16c]/10 border border-[#ffc16c]/30 rounded">
              {project.number}
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-[#e5e2e1]">
              {project.title} — System Inspector
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded bg-[#201f1f] border border-[#514536]/50 text-[#d6c4b0] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#514536]/40 bg-[#171717] px-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 font-mono text-xs uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
              activeTab === 'overview'
                ? 'border-[#ffc16c] text-[#ffc16c] font-bold'
                : 'border-transparent text-[#d6c4b0]/70 hover:text-[#d6c4b0]'
            }`}
          >
            Architecture Overview
          </button>
          <button
            onClick={() => setActiveTab('simulation')}
            className={`py-3 px-4 font-mono text-xs uppercase tracking-wider border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === 'simulation'
                ? 'border-[#ffc16c] text-[#ffc16c] font-bold'
                : 'border-transparent text-[#d6c4b0]/70 hover:text-[#d6c4b0]'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Interactive Simulator</span>
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`py-3 px-4 font-mono text-xs uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
              activeTab === 'architecture'
                ? 'border-[#ffc16c] text-[#ffc16c] font-bold'
                : 'border-transparent text-[#d6c4b0]/70 hover:text-[#d6c4b0]'
            }`}
          >
            Pipeline Steps
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-mono text-xs text-[#ffc16c] uppercase tracking-widest mb-2 font-semibold">
                  System Blueprint
                </h4>
                <p className="text-base text-[#d6c4b0] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Highlight Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-[#131313] border border-[#514536]/30 rounded">
                  <div className="font-mono text-xs text-[#ffc16c] uppercase mb-1">Architecture</div>
                  <div className="text-sm text-[#e5e2e1] font-mono">{project.architecture}</div>
                </div>
                <div className="p-4 bg-[#131313] border border-[#514536]/30 rounded">
                  <div className="font-mono text-xs text-[#ffc16c] uppercase mb-1">Challenge Solved</div>
                  <div className="text-sm text-[#e5e2e1]">{project.challenge}</div>
                </div>
              </div>

              {/* Key Implementation Highlights */}
              <div>
                <h4 className="font-mono text-xs text-[#ffc16c] uppercase tracking-widest mb-3 font-semibold">
                  Key Technical Achievements
                </h4>
                <ul className="space-y-2">
                  {project.keyHighlights.map((hl, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#d6c4b0]">
                      <CheckCircle2 className="w-4 h-4 text-[#ffc16c] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="font-mono text-xs text-[#d6c4b0]/70 uppercase tracking-widest mb-2">
                  Component Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((st) => (
                    <span key={st} className="px-3 py-1 bg-[#201f1f] border border-[#514536]/40 rounded font-mono text-xs text-[#e5e2e1]">
                      {st}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'simulation' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-lg font-bold text-[#e5e2e1]">Live Pipeline Sandbox</h4>
                  <p className="text-xs text-[#d6c4b0]/70 font-mono">
                    Simulate real-time orchestration payload and monitor latency.
                  </p>
                </div>
                <button
                  onClick={runSimulation}
                  disabled={isSimulating}
                  className="px-5 py-2.5 bg-[#ffc16c] hover:bg-[#ffddb5] text-[#2a1800] rounded font-mono text-xs uppercase tracking-wider font-bold flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isSimulating ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                  <span>{isSimulating ? 'Executing...' : 'Run Pipeline'}</span>
                </button>
              </div>

              {/* Execution Console Box */}
              <div className="p-4 bg-[#0e0e0e] border border-[#ffc16c]/30 rounded font-mono text-xs text-[#e5e2e1] min-h-48 space-y-2">
                <div className="text-[#d6c4b0]/50 border-b border-[#514536]/30 pb-2 flex items-center justify-between">
                  <span>TERMINAL OUTPUT // {project.title.toUpperCase()}_STREAM</span>
                  <span className="text-[#ffc16c]">STATUS: {isSimulating ? 'RUNNING' : simLogs.length ? 'COMPLETED' : 'IDLE'}</span>
                </div>

                {simLogs.length === 0 ? (
                  <div className="text-[#d6c4b0]/40 py-8 text-center">
                    Click "Run Pipeline" above to execute an orchestrated test payload.
                  </div>
                ) : (
                  simLogs.map((log, i) => (
                    <div key={i} className={i === simLogs.length - 1 ? 'text-[#ffc16c]' : 'text-[#e5e2e1]'}>
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-4">
              <h4 className="font-mono text-xs text-[#ffc16c] uppercase tracking-widest font-semibold">
                Orchestration Sequence Flow
              </h4>

              {project.architectureDiagram ? (
                <div className="space-y-3">
                  {project.architectureDiagram.map((step, index) => (
                    <div
                      key={index}
                      className="p-3.5 bg-[#131313] border border-[#514536]/40 rounded flex items-center gap-4"
                    >
                      <div className="w-6 h-6 rounded-full bg-[#ffc16c]/20 border border-[#ffc16c] text-[#ffc16c] font-mono text-xs flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <span className="font-mono text-xs sm:text-sm text-[#e5e2e1]">{step}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#d6c4b0]">No diagram data available.</p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#131313] border-t border-[#514536]/40 flex justify-between items-center">
          <span className="font-mono text-[11px] text-[#d6c4b0]/50">
            Parteek Yadav • Production Verified
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-[#201f1f] text-xs font-mono uppercase tracking-wider text-[#d6c4b0] hover:text-white"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
