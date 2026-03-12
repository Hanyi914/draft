import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Activity, HeartPulse, CheckCircle2, XCircle, AlertCircle, HelpCircle, TrendingUp, TrendingDown, Zap, ShieldCheck, Globe } from 'lucide-react';
import { ComposedChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Label, Cell, Scatter } from 'recharts';

// Initial seed data for a more realistic monitoring trend
const generateInitialData = () => {
  const data = [];
  let currentX = 124000;
  for (let i = 0; i < 24; i++) {
    // Accuracy rate: more realistic fluctuations around 94-97%
    const y = 94 + Math.random() * 3 + Math.sin(i * 0.8) * 1;
    data.push({
      x: currentX,
      y: parseFloat(y.toFixed(2)),
      volume: Math.floor(1000 + Math.random() * 4000),
    });
    currentX += 4000; // Larger steps to avoid tick overlap
  }
  return data;
};

export function DashboardView({ lang }: { lang: 'ZH' | 'EN' }) {
  const [isMounted, setIsMounted] = useState(false);
  const [chartData] = useState(generateInitialData());

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const currentAccuracy = chartData[chartData.length - 1].y;
  const targetAccuracy = 95;
  
  // Risk Analysis
  const riskBuckets = chartData.filter(d => d.y < targetAccuracy);
  const riskCount = riskBuckets.length;
  const minAccuracy = Math.min(...chartData.map(d => d.y));
  const isCritical = minAccuracy < 92;

  // Weighted Average Calculation
  const totalVolume = chartData.reduce((acc, curr) => acc + curr.volume, 0);
  const weightedSum = chartData.reduce((acc, curr) => acc + (curr.y * curr.volume), 0);
  const avgAccuracy = parseFloat((weightedSum / totalVolume).toFixed(2));
  const isOverallPass = avgAccuracy >= targetAccuracy;

  const stats = [
    { label: lang === 'ZH' ? '全局资产总量' : 'Global Asset Volume', value: '124,592', icon: Activity, color: 'text-blue-600', iconBg: 'bg-blue-50', ring: 'ring-blue-100', accent: 'bg-blue-500', shadow: 'group-hover:shadow-[0_0_12px_rgba(59,130,246,0.3)]', hoverBorder: 'hover:border-blue-300/50' },
    { label: lang === 'ZH' ? '健康/就绪态' : 'Healthy/Ready State', value: '118,204', icon: CheckCircle2, color: 'text-emerald-600', iconBg: 'bg-emerald-50', ring: 'ring-emerald-100', accent: 'bg-emerald-500', shadow: 'group-hover:shadow-[0_0_12px_rgba(16,185,129,0.3)]', hoverBorder: 'hover:border-emerald-300/50' },
    { label: lang === 'ZH' ? '熔断/离线态' : 'Broken/Offline State', value: '4,102', icon: XCircle, color: 'text-rose-600', iconBg: 'bg-rose-50', ring: 'ring-rose-100', accent: 'bg-rose-500', shadow: 'group-hover:shadow-[0_0_12px_rgba(244,63,94,0.3)]', hoverBorder: 'hover:border-rose-300/50' },
    { label: lang === 'ZH' ? '调度异常' : 'Scheduling Anomalies', value: '1,844', icon: AlertCircle, color: 'text-amber-600', iconBg: 'bg-amber-50', ring: 'ring-amber-100', accent: 'bg-amber-500', shadow: 'group-hover:shadow-[0_0_12px_rgba(245,158,11,0.3)]', hoverBorder: 'hover:border-amber-300/50' },
    { label: lang === 'ZH' ? '状态游离' : 'State Drift', value: '442', icon: HelpCircle, color: 'text-zinc-600', iconBg: 'bg-zinc-100', ring: 'ring-zinc-200', accent: 'bg-zinc-500', shadow: 'group-hover:shadow-[0_0_12px_rgba(113,113,122,0.3)]', hoverBorder: 'hover:border-zinc-300/50' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Row: Core Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Task Efficiency */}
        <Card className="relative overflow-hidden border-zinc-200/80 bg-white shadow-sm hover:shadow-md transition-all duration-300 cursor-default rounded-2xl group">
          <div className="absolute top-0 right-0 w-48 h-48 -mr-12 -mt-12 rounded-full bg-indigo-500 opacity-0 group-hover:opacity-[0.06] blur-3xl transition-all duration-500 ease-out pointer-events-none" />
          <CardContent className="p-6 relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-8">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center ring-1 ring-inset ring-indigo-100/50 group-hover:scale-105 transition-all duration-300 ease-out">
                <Zap className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-indigo-50/80 rounded-full border border-indigo-100/50">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-indigo-500"></span>
                </span>
                <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider">{lang === 'ZH' ? '调度成功率水位' : 'Scheduling Success Watermark'}</span>
              </div>
            </div>
            <div className="mt-auto">
              <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-bold text-zinc-900 tracking-tight font-mono">94.2</span>
                <span className="text-sm font-bold text-zinc-500">%</span>
              </div>
              <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mt-1 mb-4">{lang === 'ZH' ? '全局调度成功率' : 'Global Scheduling Success Rate'}</div>
              <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                 <div className="h-full bg-indigo-500 w-[94%] rounded-full relative">
                    <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/30 blur-[2px]"></div>
                 </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Card 2: Health */}
        <Card className="relative overflow-hidden border-zinc-200/80 bg-white shadow-sm hover:shadow-md transition-all duration-300 cursor-default rounded-2xl group">
          <div className="absolute top-0 right-0 w-48 h-48 -mr-12 -mt-12 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-[0.06] blur-3xl transition-all duration-500 ease-out pointer-events-none" />
          <CardContent className="p-6 relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-8">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center ring-1 ring-inset ring-emerald-100/50 group-hover:scale-105 transition-all duration-300 ease-out">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-50/80 rounded-full border border-emerald-100/50">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">{lang === 'ZH' ? '系统高可用' : 'System High Availability'}</span>
              </div>
            </div>
            <div className="mt-auto">
              <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-bold text-zinc-900 tracking-tight font-mono">99.9</span>
                <span className="text-sm font-bold text-zinc-500">%</span>
              </div>
              <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mt-1 mb-4">{lang === 'ZH' ? '核心链路可用性' : 'Core Link Availability'}</div>
              <div className="h-6 w-full relative -mb-2">
                <svg className="w-full h-full" viewBox="0 0 100 24" preserveAspectRatio="none">
                  <path d="M0,20 L10,15 L20,18 L30,10 L40,12 L50,5 L60,8 L70,2 L80,5 L90,0 L100,3 L100,24 L0,24 Z" fill="url(#emeraldGradient)" opacity="0.3" />
                  <path d="M0,20 L10,15 L20,18 L30,10 L40,12 L50,5 L60,8 L70,2 L80,5 L90,0 L100,3" fill="none" stroke="#10b981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <defs>
                    <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Card 3: Proxy Network */}
        <Card className="relative overflow-hidden border-zinc-200/80 bg-white shadow-sm hover:shadow-md transition-all duration-300 cursor-default rounded-2xl group">
          <div className="absolute top-0 right-0 w-48 h-48 -mr-12 -mt-12 rounded-full bg-sky-500 opacity-0 group-hover:opacity-[0.06] blur-3xl transition-all duration-500 ease-out pointer-events-none" />
          <CardContent className="p-6 relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-8">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center ring-1 ring-inset ring-sky-100/50 group-hover:scale-105 transition-all duration-300 ease-out">
                <Globe className="w-6 h-6 text-sky-600" />
              </div>
              <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-sky-50/80 rounded-full border border-sky-100/50">
                <Activity className="w-3 h-3 text-sky-600" />
                <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider">{lang === 'ZH' ? '网络拓扑健康' : 'Network Topology Health'}</span>
              </div>
            </div>
            <div className="mt-auto">
              <div className="flex items-baseline space-x-1.5">
                <span className="text-3xl font-bold text-zinc-900 tracking-tight font-mono">124</span>
                <span className="text-sm font-bold text-zinc-500">ms</span>
              </div>
              <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest mt-1 mb-4">{lang === 'ZH' ? '全局 RPC 延迟中位数' : 'Global RPC Latency Median'}</div>
              <div className="flex items-end h-4 w-full space-x-1">
                {[40, 60, 45, 80, 55, 90, 65, 100, 75, 85].map((h, i) => (
                  <div key={i} className="flex-1 bg-sky-100 rounded-t-sm overflow-hidden relative">
                    <div className="absolute bottom-0 left-0 w-full bg-sky-500 rounded-t-sm" style={{ height: `${h}%` }}></div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Middle Row: Aggregate Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className={`group relative overflow-hidden border-zinc-200/80 bg-white shadow-sm hover:shadow-md ${stat.hoverBorder} transition-all duration-300 cursor-default rounded-2xl`}>
            {/* Ambient background glows - kept subtle and stable */}
            <div className={`absolute top-0 right-0 w-48 h-48 -mr-12 -mt-12 rounded-full ${stat.accent} opacity-0 group-hover:opacity-[0.06] blur-3xl transition-all duration-500 ease-out pointer-events-none`} />
            <div className={`absolute bottom-0 left-0 w-32 h-32 -ml-8 -mb-8 rounded-full ${stat.accent} opacity-0 group-hover:opacity-[0.04] blur-2xl transition-all duration-500 ease-out delay-75 pointer-events-none`} />
            
            <CardContent className="p-6 relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-8">
                <div className={`w-12 h-12 rounded-2xl ${stat.iconBg} flex items-center justify-center ring-1 ring-inset ${stat.ring} group-hover:scale-105 transition-all duration-300 ease-out ${stat.shadow}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <div className="space-y-1.5 mt-auto">
                <div className="text-3xl font-bold text-zinc-900 tracking-tight font-mono">{stat.value}</div>
                <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bottom Row: Accuracy vs Scale Chart */}
      <Card className="shadow-sm border-zinc-200 overflow-hidden">
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-0 pt-6 px-6">
          <div className="space-y-1.5">
            <CardTitle className="text-zinc-900 flex items-center text-lg font-bold tracking-tight">
              <Activity className="w-5 h-5 mr-2 text-blue-600" />
              {lang === 'ZH' ? '资产规模与调度成功率关联分析' : 'Asset Scale vs. Scheduling Success Correlation'}
            </CardTitle>
            <div className="flex items-center text-xs text-zinc-500 font-medium">
              <span>{lang === 'ZH' ? '监控不同资产规模区间下的调度成功率表现，识别潜在的规模瓶颈' : 'Monitor scheduling success performance across different asset scale intervals to identify potential scale bottlenecks'}</span>
              <div className="ml-2 group relative cursor-help">
                <HelpCircle className="w-3.5 h-3.5 text-zinc-300" />
                <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-48 p-2 bg-zinc-900 text-white text-[10px] rounded shadow-xl z-50 leading-relaxed">
                  {lang === 'ZH' ? '基于样本量加权平均算法计算全局指标，背景浅色条柱代表该区间的样本权重。' : 'Overall metrics calculated via volume-weighted average. Background bars show sample weight.'}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5">
                {lang === 'ZH' ? '加权平均成功率' : 'WEIGHTED AVG SUCCESS RATE'}
              </span>
              <div className="flex items-baseline space-x-4">
                <div className="flex flex-col items-end gap-1.5">
                  <div className={`px-2 py-0.5 rounded text-[10px] font-black tracking-tighter ${isOverallPass ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                    {isOverallPass ? (lang === 'ZH' ? '全局水位达标' : 'GLOBAL WATERMARK MET') : (lang === 'ZH' ? '全局水位告警' : 'GLOBAL WATERMARK ALERT')}
                  </div>
                  {riskCount > 0 && (
                    <span className={`text-[10px] font-bold flex items-center ${isCritical ? 'text-rose-600' : 'text-rose-400'}`}>
                      <AlertCircle className="w-3 h-3 mr-1" />
                      {lang === 'ZH' ? `${riskCount}个规模区间存在熔断风险` : `${riskCount} Scale Intervals at Circuit Break Risk`}
                    </span>
                  )}
                </div>
                <span className={`text-4xl font-mono font-black leading-none ${isOverallPass ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {avgAccuracy}<span className="text-xl ml-0.5">%</span>
                </span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-4 pb-6">
          <div className="h-[340px] w-full mt-4 relative">
            {isMounted && (
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={chartData} margin={{ top: 40, right: 140, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f4" />
                  <XAxis 
                    dataKey="x" 
                    axisLine={{ stroke: '#e4e4e7' }} 
                    tickLine={false} 
                    tick={{ fill: '#71717a', fontSize: 10, fontWeight: 500 }} 
                    tickMargin={12}
                    interval={3} // Show fewer labels for better scannability
                    tickFormatter={(val) => {
                      const start = Math.floor(val / 1000);
                      return `${start}k`;
                    }}
                  />
                  <YAxis 
                    yAxisId="left"
                    domain={[90, 100]}
                    ticks={[90, 92, 94, 96, 98, 100]}
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#71717a', fontSize: 11, fontWeight: 500 }}
                    tickFormatter={(val) => `${val}%`}
                    tickMargin={10}
                    width={45}
                  />
                  <YAxis 
                    yAxisId="right"
                    orientation="right"
                    hide={true}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f4f4f5' }}
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const accuracyItem = payload.find(p => p.dataKey === 'y');
                        const volumeItem = payload.find(p => p.dataKey === 'volume');
                        if (!accuracyItem) return null;
                        
                        const data = accuracyItem.payload;
                        const start = Number(label);
                        const rangeText = `${start.toLocaleString()} - ${(start + 4000).toLocaleString()}`;
                        const isRisk = data.y < targetAccuracy;

                        return (
                          <div className="bg-white p-2.5 rounded-md border border-zinc-200 shadow-sm min-w-[150px]">
                            <div className="text-[11px] font-medium text-zinc-500 mb-2 pb-2 border-b border-zinc-100 flex justify-between items-center">
                              <span>{rangeText}</span>
                              <div className={`w-1.5 h-1.5 rounded-full ${isRisk ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                            </div>
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] text-zinc-600">{lang === 'ZH' ? '成功率' : 'Success Rate'}</span>
                                <span className={`text-[12px] font-semibold font-mono ${isRisk ? 'text-rose-600' : 'text-zinc-900'}`}>
                                  {data.y}%
                                </span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] text-zinc-600">{lang === 'ZH' ? '样本量' : 'Volume'}</span>
                                <span className="text-[12px] font-semibold font-mono text-zinc-900">
                                  {volumeItem?.value?.toLocaleString() || '0'}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <ReferenceLine 
                    yAxisId="left"
                    y={targetAccuracy} 
                    stroke="#f43f5e" 
                    strokeDasharray="6 4" 
                    strokeWidth={2}
                  >
                    <Label 
                      value={lang === 'ZH' ? `目标基准水位 ${targetAccuracy}%` : `Target Watermark ${targetAccuracy}%`} 
                      position="right" 
                      offset={10}
                      style={{ fill: '#f43f5e', fontSize: 12, fontWeight: 900, letterSpacing: '0.05em' }} 
                    />
                  </ReferenceLine>
                  
                  {/* Volume Context (Background Bars) - Linked to RIGHT axis */}
                  <Bar 
                    yAxisId="right"
                    dataKey="volume" 
                    name={lang === 'ZH' ? '样本量' : 'Volume'}
                    barSize={48}
                    fill="#f4f4f5"
                    radius={[8, 8, 0, 0]}
                    opacity={0.4}
                    isAnimationActive={false}
                  />

                  {/* Lollipop Stick - Linked to LEFT axis */}
                  <Bar 
                    yAxisId="left"
                    dataKey="y" 
                    name={lang === 'ZH' ? '成功率' : 'Success Rate'}
                    barSize={4}
                    fill="#e2e8f0"
                    radius={[2, 2, 0, 0]}
                  >
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-bar-${index}`} 
                        fill={entry.y < targetAccuracy ? '#fecdd3' : '#dbeafe'} 
                      />
                    ))}
                  </Bar>
                  
                  {/* Lollipop Head - Linked to LEFT axis */}
                  <Scatter 
                    yAxisId="left"
                    dataKey="y" 
                    name={lang === 'ZH' ? '成功率' : 'Success Rate'}
                  >
                    {chartData.map((entry, index) => (
                      <Cell 
                        key={`cell-dot-${index}`} 
                        fill={entry.y < targetAccuracy ? '#f43f5e' : '#3b82f6'} 
                        r={7}
                        strokeWidth={3}
                        stroke="#fff"
                      />
                    ))}
                  </Scatter>
                </ComposedChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
