"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ComposedChart,
  Line,
  LineChart
} from "recharts";

import {
  FolderGit2,
  GitCommit,
  FileCode2,
  TrendingDown,
  TrendingUp,
  LayoutDashboard,
  ShieldAlert,
  BrainCircuit,
  WalletCards,
  Code2
} from "lucide-react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("context");
  
  // Estado: Controla a visibilidade dos Radares (Context)
  const [activeRadarSeries, setActiveRadarSeries] = useState({ Pré: true, Pós: true });

  // --- NOVO ESTADO: Controla a visibilidade das Áreas (RQ2) ---
  const [activeAreaRq2, setActiveAreaRq2] = useState({ Pré: true, Pós: true });

  // --- FUNÇÃO DE FORMATAÇÃO DE EIXOS CORRIGIDA ---
  const formatAxis = (value) => {
    if (typeof value !== 'number') return value;
    if (value >= 1000000) return `${(value / 1000000).toFixed(1).replace('.', ',')}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(1).replace('.', ',')}k`;
    
    // Resolve o problema de números quebrados gigantes (ex: 13.98000000000001)
    if (!Number.isInteger(value)) {
      return value.toFixed(2).replace('.', ',');
    }
    
    return value.toString().replace('.', ',');
  };

  const formatTooltip = (value) => {
    if (typeof value === 'number') {
      // Se for número quebrado, formata com 2 casas decimais no tooltip também
      if (!Number.isInteger(value)) {
        return new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(value);
      }
      return new Intl.NumberFormat('pt-BR').format(value);
    }
    return value;
  };

  // --- DADOS ---
  const datasetInfo = [
    { title: "Repositórios", value: "728", icon: FolderGit2, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "Commits", value: "6.238", icon: GitCommit, color: "text-indigo-600", bg: "bg-indigo-100" },
    { title: "Arquivos", value: "30.252", icon: FileCode2, color: "text-purple-600", bg: "bg-purple-100" },
    { title: "KLOC (Pré)", value: "13.621", icon: Code2, color: "text-slate-600", bg: "bg-slate-100" },
    { title: "KLOC (Pós)", value: "14.088", icon: Code2, color: "text-green-600", bg: "bg-green-100" },
  ];

  const severityData = [
    { name: "Blocker", Pré: 11414, Pós: 11531 },
    { name: "Critical", Pré: 60875, Pós: 62564 },
    { name: "Major", Pré: 55508, Pós: 56232 }
  ];

  const severityPieDataPos = [
    { name: "Blocker", value: 11531 },
    { name: "Critical", value: 62564 },
    { name: "Major", value: 56232 }
  ];
  const PIE_COLORS = ['#ef4444', '#f97316', '#eab308'];

  const overviewData = [
    { metric: "Smells", Pré: 181347, Pós: 185069 },
    { metric: "Violations", Pré: 192106, Pós: 196193 },
    { metric: "Complexity", Pré: 1989183, Pós: 2055465 },
    { metric: "Cog. Complexity", Pré: 2329237, Pós: 2398452 },
    { metric: "Tech Debt", Pré: 1834305, Pós: 1884483 }
  ];

  // RQ1
  const rq1Data = [
    { metric: "Smells / KLOC", Pré: 13.31, Pós: 13.13 },
    { metric: "Violations / KLOC", Pré: 14.10, Pós: 13.92 },
  ];

  const rq1AbsoluteData = [
    { metric: "Smells (Total)", Pré: 181347, Pós: 185069 },
    { metric: "Violations (Total)", Pré: 192106, Pós: 196193 },
  ];

  const rq1SeverityKloc = [
    { metric: "Blocker/KLOC", Pré: 0.838, Pós: 0.818 },
    { metric: "Critical/KLOC", Pré: 4.469, Pós: 4.440 },
    { metric: "Major/KLOC", Pré: 4.075, Pós: 3.991 }
  ];

  // RQ2
  const rq2Data = [
    { metric: "Cyclomatic", Pré: 146.03, Pós: 145.89 },
    { metric: "Cognitive", Pré: 171.00, Pós: 170.24 }
  ];

  const rq2AbsoluteData = [
    { metric: "Cyclomatic Total", Pré: 1989183, Pós: 2055465 },
    { metric: "Cognitive Total", Pré: 2329237, Pós: 2398452 }
  ];

  // RQ3
  const rq3Data = [
    { metric: "Debt/KLOC", Pré: 134.66, Pós: 133.76 }
  ];

  const rq3TotalData = [
    { metric: "Total Debt (Mins)", Pré: 1834305, Pós: 1884483 }
  ];

  const rq3DaysData = [
    { metric: "Dívida em Dias", Pré: Math.round(1834305 / 480), Pós: Math.round(1884483 / 480) }
  ];

  // --- COMPONENTES REUTILIZÁVEIS ---
  const NavigationCard = ({ id, title, icon: Icon, isActive }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-3 p-4 rounded-lg border-b-4 transition-all duration-200 text-left ${
        isActive 
          ? "bg-white border-blue-600 shadow-md text-blue-700" 
          : "bg-white/60 border-transparent text-slate-500 hover:bg-white hover:shadow-sm"
      }`}
    >
      <div className={`p-2 rounded-md ${isActive ? 'bg-blue-100 text-blue-600' : 'bg-slate-100'}`}>
        <Icon size={20} />
      </div>
      <span className="font-bold text-sm lg:text-base">{title}</span>
    </button>
  );

  const MiniKPICard = ({ title, value, icon: Icon, color, bg }) => (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4 flex items-center gap-4">
      <div className={`p-3 rounded-full ${bg} ${color}`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      </div>
    </div>
  );

  const ChartCard = ({ title, children, className = "" }) => (
    <div className={`bg-white rounded-lg shadow-sm border border-slate-200 p-5 flex flex-col ${className}`}>
      <h3 className="text-slate-700 font-bold text-lg mb-4">{title}</h3>
      <div className="flex-grow min-h-[300px]">
        {children}
      </div>
    </div>
  );

  const HighlightMetric = ({ title, value, icon: Icon, isPositive }) => (
    <div className={`rounded-lg p-5 border ${isPositive ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
      <div className="flex items-center justify-between">
        <span className={`font-semibold ${isPositive ? 'text-green-700' : 'text-red-700'}`}>{title}</span>
        <Icon size={24} className={isPositive ? 'text-green-600' : 'text-red-600'} />
      </div>
      <p className={`text-4xl font-black mt-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>{value}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800 p-4 md:p-8">
      
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-slate-200 border-l-8 border-l-blue-600">
          <div>
            <h1 className="text-2xl font-black text-slate-800">Impacto de Refatorações com LLMs</h1>
            <p className="text-sm text-slate-500 font-medium">Dashboard Analítico de Qualidade de Código</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <NavigationCard id="context" title="Contextualização" icon={LayoutDashboard} isActive={activeTab === "context"} />
        <NavigationCard id="rq1" title="RQ1: Qualidade" icon={ShieldAlert} isActive={activeTab === "rq1"} />
        <NavigationCard id="rq2" title="RQ2: Complexidade" icon={BrainCircuit} isActive={activeTab === "rq2"} />
        <NavigationCard id="rq3" title="RQ3: Dívida Técnica" icon={WalletCards} isActive={activeTab === "rq3"} />
      </div>

      <div className="max-w-7xl mx-auto">

        {/* --- ABA: CONTEXTUALIZAÇÃO --- */}
        {activeTab === "context" && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {datasetInfo.map((item, index) => (
                <MiniKPICard key={index} {...item} />
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              
              <ChartCard title="Radar de Impacto Geral" className="lg:col-span-1">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="65%" data={overviewData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="metric" tick={{ fill: '#475569', fontSize: 11 }} />
                    
                    {activeRadarSeries.Pré && (
                      <Radar name="Pré" dataKey="Pré" stroke="#ef4444" fill="#f87171" fillOpacity={0.5} />
                    )}
                    
                    {activeRadarSeries.Pós && (
                      <Radar name="Pós" dataKey="Pós" stroke="#10b981" fill="#34d399" fillOpacity={0.6} />
                    )}

                    <Legend 
                      verticalAlign="bottom"
                      content={() => (
                        <div className="flex justify-center gap-6 pt-5">
                          <button
                            onClick={() => setActiveRadarSeries(prev => ({ ...prev, Pré: !prev.Pré }))}
                            className={`flex items-center gap-2 text-sm font-semibold transition-all focus:outline-none hover:opacity-80 ${
                              !activeRadarSeries.Pré ? 'opacity-30 grayscale' : 'opacity-100'
                            }`}
                          >
                            <div className="w-3 h-3 rounded-sm bg-[#ef4444]"></div>
                            <span>Pré</span>
                          </button>
                          
                          <button
                            onClick={() => setActiveRadarSeries(prev => ({ ...prev, Pós: !prev.Pós }))}
                            className={`flex items-center gap-2 text-sm font-semibold transition-all focus:outline-none hover:opacity-80 ${
                              !activeRadarSeries.Pós ? 'opacity-30 grayscale' : 'opacity-100'
                            }`}
                          >
                            <div className="w-3 h-3 rounded-sm bg-[#10b981]"></div>
                            <span>Pós</span>
                          </button>
                        </div>
                      )}
                    />
                    <Tooltip formatter={formatTooltip} />
                  </RadarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Comparativo de Severidade (Pré vs Pós)" className="lg:col-span-1">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={severityData} margin={{ top: 20, right: 10, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fill: '#475569' }} axisLine={false} tickLine={false} />
                    <YAxis width={65} tickFormatter={formatAxis} tick={{ fill: '#475569' }} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={formatTooltip} />
                    <Legend />
                    <Bar dataKey="Pré" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Pós" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Distribuição de Severidade (Pós)" className="lg:col-span-1">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={severityPieDataPos}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      labelLine={false}
                    >
                      {severityPieDataPos.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={formatTooltip} />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </div>
        )}

        {/* --- ABA: RQ1 (QUALIDADE) --- */}
        {activeTab === "rq1" && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="grid md:grid-cols-2 gap-6">
              <HighlightMetric title="Redução de Code Smells (Por KLOC)" value="-1,33%" icon={TrendingDown} isPositive={true} />
              <HighlightMetric title="Redução de Violações (Por KLOC)" value="-1,26%" icon={TrendingDown} isPositive={true} />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <ChartCard title="Volume Absoluto de Problemas">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rq1AbsoluteData} margin={{ top: 20, right: 10, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                    <XAxis dataKey="metric" tick={{ fill: '#475569' }} axisLine={false} tickLine={false}/>
                    <YAxis width={65} tickFormatter={formatAxis} tick={{ fill: '#475569' }} axisLine={false} tickLine={false} domain={['dataMin - 5000', 'dataMax + 5000']}/>
                    <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={formatTooltip} />
                    <Legend />
                    <Bar dataKey="Pré" fill="#94a3b8" barSize={50} radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Pós" fill="#10b981" barSize={50} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Evolução: Smells e Violações / KLOC">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={rq1Data} margin={{ top: 20, right: 20, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                    <XAxis dataKey="metric" tick={{ fill: '#475569' }} axisLine={false} tickLine={false}/>
                    <YAxis width={65} tickFormatter={formatAxis} tick={{ fill: '#475569' }} axisLine={false} tickLine={false} domain={['dataMin - 0.2', 'dataMax + 0.2']}/>
                    <Tooltip formatter={formatTooltip} />
                    <Legend />
                    <Line type="monotone" dataKey="Pré" stroke="#94a3b8" strokeWidth={3} dot={{ r: 6 }} />
                    <Line type="monotone" dataKey="Pós" stroke="#10b981" strokeWidth={3} dot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Violações por Severidade / KLOC (Detalhado)" className="lg:col-span-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rq1SeverityKloc} layout="vertical" margin={{ top: 20, right: 30, left: 20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0"/>
                    <XAxis type="number" tickFormatter={formatAxis} tick={{ fill: '#475569' }} axisLine={false} tickLine={false}/>
                    <YAxis dataKey="metric" width={100} type="category" tick={{ fill: '#475569', fontSize: 13 }} axisLine={false} tickLine={false}/>
                    <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={formatTooltip}/>
                    <Legend />
                    <Bar dataKey="Pré" fill="#94a3b8" radius={[0, 4, 4, 0]} barSize={24} />
                    <Bar dataKey="Pós" fill="#10b981" radius={[0, 4, 4, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </div>
        )}

        {/* --- ABA: RQ2 (COMPLEXIDADE) --- */}
        {activeTab === "rq2" && (
          <div className="space-y-6 animate-in fade-in duration-500">
             <div className="grid md:grid-cols-2 gap-6">
              <HighlightMetric title="Redução da Comp. Ciclomática / KLOC" value="-0,09%" icon={TrendingDown} isPositive={true} />
              <HighlightMetric title="Redução da Comp. Cognitiva / KLOC" value="-0,44%" icon={TrendingDown} isPositive={true} />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              
              <ChartCard title="Comparativo de Complexidade Absoluta">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rq2AbsoluteData} margin={{ top: 20, right: 10, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                    <XAxis dataKey="metric" tick={{ fill: '#475569' }} axisLine={false} tickLine={false}/>
                    <YAxis width={65} tickFormatter={formatAxis} tick={{ fill: '#475569' }} axisLine={false} tickLine={false} domain={['dataMin - 50000', 'dataMax + 50000']}/>
                    <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={formatTooltip}/>
                    <Legend />
                    <Bar dataKey="Pré" fill="#94a3b8" barSize={50} radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Pós" fill="#10b981" barSize={50} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              {/* --- Gráfico de Área Interativo --- */}
              <ChartCard title="Tendência de Complexidade / KLOC (Área)">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={rq2Data} margin={{ top: 20, right: 30, left: 10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorPreRq2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorPosRq2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                    <XAxis dataKey="metric" tick={{ fill: '#475569' }} axisLine={false} tickLine={false}/>
                    <YAxis width={65} tickFormatter={formatAxis} domain={['dataMin - 5', 'dataMax + 5']} tick={{ fill: '#475569' }} axisLine={false} tickLine={false}/>
                    <Tooltip formatter={formatTooltip} />
                    
                    {activeAreaRq2.Pré && (
                      <Area type="monotone" dataKey="Pré" stroke="#94a3b8" fillOpacity={1} fill="url(#colorPreRq2)" />
                    )}
                    {activeAreaRq2.Pós && (
                      <Area type="monotone" dataKey="Pós" stroke="#10b981" fillOpacity={1} fill="url(#colorPosRq2)" />
                    )}

                    <Legend 
                      verticalAlign="bottom"
                      content={() => (
                        <div className="flex justify-center gap-6 pt-5">
                          <button
                            onClick={() => setActiveAreaRq2(prev => ({ ...prev, Pré: !prev.Pré }))}
                            className={`flex items-center gap-2 text-sm font-semibold transition-all focus:outline-none hover:opacity-80 ${
                              !activeAreaRq2.Pré ? 'opacity-30 grayscale' : 'opacity-100'
                            }`}
                          >
                            <div className="w-3 h-3 rounded-sm bg-[#94a3b8]"></div>
                            <span>Pré</span>
                          </button>
                          
                          <button
                            onClick={() => setActiveAreaRq2(prev => ({ ...prev, Pós: !prev.Pós }))}
                            className={`flex items-center gap-2 text-sm font-semibold transition-all focus:outline-none hover:opacity-80 ${
                              !activeAreaRq2.Pós ? 'opacity-30 grayscale' : 'opacity-100'
                            }`}
                          >
                            <div className="w-3 h-3 rounded-sm bg-[#10b981]"></div>
                            <span>Pós</span>
                          </button>
                        </div>
                      )}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartCard>

            </div>
          </div>
        )}

        {/* --- ABA: RQ3 (DÍVIDA TÉCNICA) --- */}
        {activeTab === "rq3" && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="grid md:grid-cols-2 gap-6">
              <HighlightMetric title="Aumento do Tech Debt Total (Absoluto)" value="+2,74%" icon={TrendingUp} isPositive={false} />
              <HighlightMetric title="Redução do Tech Debt Normalizado / KLOC" value="-0,67%" icon={TrendingDown} isPositive={true} />
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <ChartCard title="Tech Debt Total (Minutos)" className="lg:col-span-1">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rq3TotalData} margin={{ top: 20, right: 10, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                    <XAxis dataKey="metric" tick={{ fill: '#475569' }} axisLine={false} tickLine={false}/>
                    <YAxis width={65} tickFormatter={formatAxis} tick={{ fill: '#475569' }} axisLine={false} tickLine={false} domain={['dataMin - 100000', 'dataMax + 100000']}/>
                    <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={formatTooltip} />
                    <Legend />
                    <Bar dataKey="Pré" fill="#94a3b8" barSize={60} radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Pós" fill="#10b981" barSize={60} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Tradução para Dias de Trabalho (8h/dia)" className="lg:col-span-1">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rq3DaysData} margin={{ top: 20, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                    <XAxis dataKey="metric" tick={{ fill: '#475569' }} axisLine={false} tickLine={false}/>
                    <YAxis width={50} tickFormatter={formatAxis} tick={{ fill: '#475569' }} axisLine={false} tickLine={false} domain={['dataMin - 200', 'dataMax + 200']}/>
                    <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={(val) => `${val} dias`} />
                    <Legend />
                    <Bar dataKey="Pré" fill="#94a3b8" barSize={60} radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Pós" fill="#10b981" barSize={60} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Dívida Técnica Normalizada / KLOC" className="lg:col-span-1">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={rq3Data} margin={{ top: 20, right: 10, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                    <XAxis dataKey="metric" tick={{ fill: '#475569' }} axisLine={false} tickLine={false}/>
                    <YAxis width={65} tickFormatter={formatAxis} tick={{ fill: '#475569' }} axisLine={false} tickLine={false} domain={['dataMin - 1', 'dataMax + 1']} />
                    <Tooltip formatter={formatTooltip} />
                    <Legend />
                    <Bar dataKey="Pré" fill="#94a3b8" barSize={60} radius={[4, 4, 0, 0]} />
                    <Line type="monotone" dataKey="Pós" stroke="#10b981" strokeWidth={3} dot={{ r: 6 }} /> 
                    <Bar dataKey="Pós" fill="#10b981" barSize={60} radius={[4, 4, 0, 0]} />
                  </ComposedChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}