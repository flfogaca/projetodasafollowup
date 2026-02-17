import React, { useState } from 'react';
import { Users, Clock, Calendar, TrendingUp, Target, Zap } from 'lucide-react';

export default function TeamSchedule() {
  const [selectedPhase, setSelectedPhase] = useState<number | null>(null);

  const phases = [
    {
      id: 1,
      name: 'Fase 1: Descoberta e Design',
      weeks: 4,
      totalHours: 320,
      renan: 120,
      jhonathan: 120,
      flamarion: 80,
      color: 'blue',
      percentage: 24.8
    },
    {
      id: 2,
      name: 'Fase 2: Desenvolvimento Core',
      weeks: 6,
      totalHours: 480,
      renan: 200,
      jhonathan: 200,
      flamarion: 80,
      color: 'purple',
      percentage: 37.1
    },
    {
      id: 3,
      name: 'Fase 3: Integração e Testes',
      weeks: 4,
      totalHours: 320,
      renan: 140,
      jhonathan: 140,
      flamarion: 40,
      color: 'cyan',
      percentage: 24.8
    },
    {
      id: 4,
      name: 'Fase 4: Piloto e Deploy',
      weeks: 2,
      totalHours: 173,
      renan: 70,
      jhonathan: 70,
      flamarion: 33,
      color: 'green',
      percentage: 13.4
    }
  ];

  const teamMembers = [
    {
      name: 'Renan Jordão',
      role: 'Desenvolvedor Full-Stack Senior',
      totalHours: 530,
      percentage: 41.3,
      color: 'blue',
      specialties: ['Azure Architecture', 'Backend', 'Engine IA', 'Azure Functions']
    },
    {
      name: 'Jhonathan Ducatti',
      role: 'Desenvolvedor Full-Stack Senior',
      totalHours: 530,
      percentage: 41.3,
      color: 'cyan',
      specialties: ['Frontend React', 'Azure Functions', 'Power BI', 'Teams Integration']
    },
    {
      name: 'Flamarion Fogaça',
      role: 'Gerente de Projetos / Tech Lead',
      totalHours: 233,
      percentage: 17.4,
      color: 'green',
      specialties: ['Gestão', 'Liderança Técnica', 'Arquitetura', 'Qualidade']
    }
  ];

  const modules = [
    { name: 'Monitoramento Automático', hours: 149, color: 'blue' },
    { name: 'Categorização com IA', hours: 192, color: 'purple' },
    { name: 'Integração Teams', hours: 119, color: 'cyan' },
    { name: 'Roteamento e Escalação', hours: 178, color: 'green' },
    { name: 'Tentativas de Contato', hours: 142, color: 'amber' },
    { name: 'Qualidade de Dados', hours: 155, color: 'red' }
  ];

  const efficiencyMetrics = [
    {
      label: 'Redução de Tempo por Ticket',
      current: '45 min',
      future: '5 min',
      improvement: '-89%',
      icon: Clock,
      color: 'blue'
    },
    {
      label: 'Horas Manuais por Mês',
      current: '5.850h',
      future: '772h',
      improvement: '-87%',
      icon: TrendingUp,
      color: 'green'
    },
    {
      label: 'Taxa de Automação',
      current: '52%',
      future: '80%+',
      improvement: '+28%',
      icon: Zap,
      color: 'purple'
    },
    {
      label: 'Acurácia IA',
      current: '—',
      future: '92%',
      improvement: 'Novo',
      icon: Target,
      color: 'cyan'
    }
  ];

  const colorMap: Record<string, { bg: string; text: string; border: string; light: string }> = {
    blue: { bg: 'bg-blue-600', text: 'text-blue-400', border: 'border-blue-500', light: 'bg-blue-600/10' },
    purple: { bg: 'bg-purple-600', text: 'text-purple-400', border: 'border-purple-500', light: 'bg-purple-600/10' },
    cyan: { bg: 'bg-cyan-600', text: 'text-cyan-400', border: 'border-cyan-500', light: 'bg-cyan-600/10' },
    green: { bg: 'bg-emerald-600', text: 'text-emerald-400', border: 'border-emerald-500', light: 'bg-emerald-600/10' },
    amber: { bg: 'bg-amber-600', text: 'text-amber-400', border: 'border-amber-500', light: 'bg-amber-600/10' },
    red: { bg: 'bg-rose-600', text: 'text-rose-400', border: 'border-rose-500', light: 'bg-rose-600/10' }
  };

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Cronograma e Equipe</h2>
          <p className="text-xl text-slate-400">1.293 horas distribuídas em 4 meses com equipe dedicada</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-900/30 to-blue-900/20 border border-blue-700/50 rounded-xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-blue-400" />
              <h3 className="font-semibold text-blue-300">Esforço Total</h3>
            </div>
            <p className="text-4xl font-bold text-blue-300 mb-2">1.293h</p>
            <p className="text-sm text-blue-200">Distribuídas em 16 semanas</p>
          </div>

          <div className="bg-gradient-to-br from-purple-900/30 to-purple-900/20 border border-purple-700/50 rounded-xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="w-6 h-6 text-purple-400" />
              <h3 className="font-semibold text-purple-300">Duração</h3>
            </div>
            <p className="text-4xl font-bold text-purple-300 mb-2">4 meses</p>
            <p className="text-sm text-purple-200">16 semanas de desenvolvimento</p>
          </div>

          <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/20 border border-green-700/50 rounded-xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-green-400" />
              <h3 className="font-semibold text-green-300">Equipe</h3>
            </div>
            <p className="text-4xl font-bold text-green-300 mb-2">3 pessoas</p>
            <p className="text-sm text-green-200">2 Devs + 1 GP/Tech Lead</p>
          </div>
        </div>

        <div className="bg-slate-800/40 border border-slate-700 rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-semibold text-white mb-6">Distribuição de Horas por Fase</h3>
          <div className="space-y-4">
            {phases.map((phase) => {
              const colors = colorMap[phase.color];
              const isSelected = selectedPhase === phase.id;

              return (
                <div
                  key={phase.id}
                  onClick={() => setSelectedPhase(isSelected ? null : phase.id)}
                  className={`${colors.light} border ${colors.border} rounded-lg p-6 cursor-pointer transition-all hover:scale-[1.02] ${
                    isSelected ? 'border-opacity-100 ring-2 ring-opacity-50' : 'border-opacity-30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`${colors.bg} text-white w-10 h-10 rounded-lg flex items-center justify-center font-bold`}>
                        {phase.id}
                      </div>
                      <div>
                        <h4 className="text-white font-semibold text-lg">{phase.name}</h4>
                        <p className={`text-sm ${colors.text}`}>{phase.weeks} semanas • {phase.totalHours}h ({phase.percentage}%)</p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>Progresso</span>
                      <span>{phase.percentage}%</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${colors.bg} transition-all duration-500`}
                        style={{ width: `${phase.percentage}%` }}
                      />
                    </div>
                  </div>

                  {isSelected && (
                    <div className="mt-4 pt-4 border-t border-slate-700 grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-slate-400 mb-1">Renan Jordão</p>
                        <p className={`text-lg font-bold ${colors.text}`}>{phase.renan}h</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 mb-1">Jhonathan Ducatti</p>
                        <p className={`text-lg font-bold ${colors.text}`}>{phase.jhonathan}h</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 mb-1">Flamarion Fogaça</p>
                        <p className={`text-lg font-bold ${colors.text}`}>{phase.flamarion}h</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {teamMembers.map((member) => {
            const colors = colorMap[member.color];

            return (
              <div key={member.name} className={`bg-slate-800/40 border ${colors.border} border-opacity-30 rounded-xl p-6`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-full ${colors.bg} flex items-center justify-center text-white font-bold text-xl`}>
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{member.name}</h4>
                    <p className="text-xs text-slate-400">{member.role}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-3xl font-bold ${colors.text}`}>{member.totalHours}h</span>
                    <span className={`text-sm ${colors.text}`}>{member.percentage}%</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className={`h-full ${colors.bg}`} style={{ width: `${member.percentage}%` }} />
                  </div>
                </div>

                <div>
                  <p className="text-xs text-slate-400 mb-2">Especialidades:</p>
                  <div className="flex flex-wrap gap-1">
                    {member.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className={`text-xs px-2 py-1 ${colors.light} ${colors.text} rounded`}
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-slate-800/40 border border-slate-700 rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-semibold text-white mb-6">Módulos Funcionais - Distribuição de Horas</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {modules.map((module) => {
              const colors = colorMap[module.color];
              const percentage = ((module.hours / 1293) * 100).toFixed(1);

              return (
                <div key={module.name} className={`${colors.light} border ${colors.border} border-opacity-30 rounded-lg p-4`}>
                  <h4 className="text-white font-semibold text-sm mb-2">{module.name}</h4>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className={`text-3xl font-bold ${colors.text}`}>{module.hours}h</span>
                    <span className="text-slate-400 text-xs">({percentage}%)</span>
                  </div>
                  <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div className={`h-full ${colors.bg}`} style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-white mb-8">Ganhos de Eficiência Operacional</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {efficiencyMetrics.map((metric) => {
              const Icon = metric.icon;
              const colors = colorMap[metric.color];

              return (
                <div key={metric.label} className={`${colors.light} border ${colors.border} border-opacity-30 rounded-lg p-6`}>
                  <div className={`${colors.bg} w-10 h-10 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-slate-400 mb-3">{metric.label}</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">Atual:</span>
                      <span className="text-sm text-slate-300 font-semibold">{metric.current}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-500">Futuro:</span>
                      <span className={`text-sm font-bold ${colors.text}`}>{metric.future}</span>
                    </div>
                    <div className={`text-center text-xs font-bold ${colors.text} pt-2 border-t border-slate-700`}>
                      {metric.improvement}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 pt-8 border-t border-slate-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-red-400 mb-4">Processo Manual (Atual)</h4>
                <div className="space-y-3">
                  {[
                    'Revisão manual de 260+ tickets/dia',
                    '45 minutos por ticket em média',
                    'Categorização manual propensa a erros',
                    'Contato manual sem padronização',
                    'Escalações lentas e inconsistentes'
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="text-red-400 font-bold text-xl">✗</span>
                      <p className="text-slate-300 text-sm">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-green-400 mb-4">Com Automação (Futuro)</h4>
                <div className="space-y-3">
                  {[
                    'Processamento automático 24/7',
                    'Reduzido para 5 minutos por ticket',
                    '92% acurácia em categorização',
                    'Contato automático via Teams',
                    'Escalação inteligente instantânea'
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="text-green-400 font-bold text-xl">✓</span>
                      <p className="text-slate-300 text-sm">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
