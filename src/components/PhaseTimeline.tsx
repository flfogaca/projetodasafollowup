import { Calendar, Clock, CheckCircle2, FileText } from 'lucide-react';

export default function PhaseTimeline() {
  const phases = [
    {
      id: 1,
      name: 'Fase 1: Descoberta e Design',
      duration: '4 semanas',
      hours: '320h',
      color: 'blue',
      activities: [
        'Análise de requisitos detalhada (todos os 6 módulos)',
        'Design de arquitetura Azure (Logic Apps, Functions, SQL)',
        'Prototipagem de fluxos principais',
        'Validação com stakeholders DASA',
        'Documentação de arquitetura',
        'Backlog refinement'
      ],
      deliverables: [
        'Documento de arquitetura Azure-DASA',
        'Protótipos de fluxos principais',
        'Backlog priorizado',
        'Validação com cliente'
      ]
    },
    {
      id: 2,
      name: 'Fase 2: Desenvolvimento Core',
      duration: '6 semanas',
      hours: '480h',
      color: 'purple',
      activities: [
        'Desenvolvimento de 5 Azure Functions',
        'Configuração de Azure Logic Apps workflows',
        'Desenvolvimento de dashboard React',
        'Integração com Azure OpenAI GPT-4o',
        'Integração com ServiceNow, Teams, Active Directory',
        'Desenvolvimento de banco de dados (Azure SQL)',
        'Implementação de segurança (RBAC, encryption)'
      ],
      deliverables: [
        '5 Azure Functions desenvolvidas e testadas',
        '5+ Azure Logic Apps workflows configurados',
        'Dashboard React com Power BI embarcado',
        'Integração com ServiceNow, Teams, Azure OpenAI',
        'Banco de dados estruturado',
        'Segurança implementada (LGPD compliant)'
      ]
    },
    {
      id: 3,
      name: 'Fase 3: Integração e Testes',
      duration: '4 semanas',
      hours: '320h',
      color: 'cyan',
      activities: [
        'Testes de integração end-to-end',
        'Testes de performance e carga',
        'Testes de segurança e penetration testing',
        'Testes de conformidade LGPD',
        'UAT com grupo select DASA',
        'Documentação técnica completa',
        'Documentação de usuário',
        'Preparação de runbooks'
      ],
      deliverables: [
        'Relatório de testes de integração',
        'Relatório de testes de performance',
        'Relatório de testes de segurança',
        'Documentação técnica completa',
        'Documentação de usuário',
        'Runbooks e troubleshooting guides'
      ]
    },
    {
      id: 4,
      name: 'Fase 4: Piloto e Deploy',
      duration: '2 semanas',
      hours: '173h',
      color: 'green',
      activities: [
        'Validação em ambiente de homologação',
        'Testes finais com dados reais',
        'Deploy em produção',
        'Monitoramento inicial',
        'Treinamento de usuários (24h)',
        'Treinamento de administradores',
        'Documentação de go-live',
        'Suporte pós-deploy (primeiras 2 semanas)'
      ],
      deliverables: [
        'Sistema em produção',
        'Documentação de go-live',
        'Usuários treinados',
        'Administradores treinados',
        'Suporte inicial configurado'
      ]
    }
  ];

  const colorMap = {
    blue: { bg: 'bg-blue-600', text: 'text-blue-400', border: 'border-blue-500', light: 'bg-blue-600/10' },
    purple: { bg: 'bg-purple-600', text: 'text-purple-400', border: 'border-purple-500', light: 'bg-purple-600/10' },
    cyan: { bg: 'bg-cyan-600', text: 'text-cyan-400', border: 'border-cyan-500', light: 'bg-cyan-600/10' },
    green: { bg: 'bg-emerald-600', text: 'text-emerald-400', border: 'border-emerald-500', light: 'bg-emerald-600/10' }
  };

  return (
    <section id="cronograma" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calendar className="w-8 h-8 text-blue-400" />
            <h2 className="text-4xl font-bold text-white">Cronograma de Fases</h2>
          </div>
          <p className="text-xl text-slate-300">
            4 fases estruturadas para entrega completa em 16 semanas (4 meses)
          </p>
        </div>

        <div className="mb-12 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-xl p-8 border border-blue-500/30">
          <div className="grid grid-cols-4 gap-4">
            {phases.map((phase, index) => {
              const colors = colorMap[phase.color as keyof typeof colorMap];
              return (
                <div key={phase.id} className="text-center">
                  <div className={`${colors.bg} text-white px-3 py-2 rounded-lg font-bold text-sm mb-2`}>
                    Fase {phase.id}
                  </div>
                  <div className={`text-2xl font-bold ${colors.text} mb-1`}>{phase.duration}</div>
                  <div className="text-slate-400 text-xs">{phase.hours}</div>
                  {index < phases.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-2 text-slate-600 text-xl">→</div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-6 pt-6 border-t border-slate-700">
            <div className="flex items-center justify-between">
              <div className="text-slate-400 text-sm">Total do Projeto</div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-slate-400 text-xs">Duração</div>
                  <div className="text-white text-xl font-bold">16 semanas</div>
                </div>
                <div className="text-right">
                  <div className="text-slate-400 text-xs">Esforço Total</div>
                  <div className="text-white text-xl font-bold">1.293h</div>
                </div>
                <div className="text-right">
                  <div className="text-slate-400 text-xs">Equipe</div>
                  <div className="text-white text-xl font-bold">2 devs + 1 GP</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {phases.map((phase, index) => {
            const colors = colorMap[phase.color as keyof typeof colorMap];

            return (
              <div key={phase.id} className={`bg-slate-800/50 rounded-xl border ${colors.border} border-opacity-30 overflow-hidden hover:border-opacity-60 transition-all`}>
                <div className={`${colors.light} p-6 border-b ${colors.border} border-opacity-20`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`${colors.bg} text-white w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl`}>
                        {phase.id}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">{phase.name}</h3>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar className={`w-4 h-4 ${colors.text}`} />
                            <span className={colors.text}>{phase.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className={`w-4 h-4 ${colors.text}`} />
                            <span className={colors.text}>{phase.hours}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                        <CheckCircle2 className={`w-5 h-5 ${colors.text}`} />
                        Atividades Principais
                      </h4>
                      <ul className="space-y-2">
                        {phase.activities.map((activity, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm">
                            <div className={`w-1.5 h-1.5 rounded-full ${colors.bg} mt-2 flex-shrink-0`}></div>
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                        <FileText className={`w-5 h-5 ${colors.text}`} />
                        Entregáveis
                      </h4>
                      <div className="space-y-3">
                        {phase.deliverables.map((deliverable, idx) => (
                          <div key={idx} className={`${colors.light} rounded-lg p-3 border ${colors.border} border-opacity-20`}>
                            <div className="flex items-start gap-2">
                              <CheckCircle2 className={`w-4 h-4 ${colors.text} mt-0.5 flex-shrink-0`} />
                              <span className="text-white text-sm">{deliverable}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12">
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl p-8 border border-slate-600">
            <h3 className="text-xl font-bold text-white mb-6">Metodologia Ágil (Scrum)</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Sprints', value: '2 semanas', icon: '🔄' },
                { label: 'Daily Standups', value: '15 min/dia', icon: '☀️' },
                { label: 'Reviews', value: 'Fim de sprint', icon: '🎯' },
                { label: 'Retrospectivas', value: 'Melhoria contínua', icon: '💡' }
              ].map((item, index) => (
                <div key={index} className="bg-slate-800/50 rounded-lg p-4 border border-slate-600">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="text-slate-400 text-sm font-medium mb-1">{item.label}</div>
                  <div className="text-white font-semibold text-sm">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
