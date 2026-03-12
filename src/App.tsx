import { useState } from 'react';
import { LayoutDashboard, ListTodo, Users, Network, Settings, Activity, Globe, Power } from 'lucide-react';
import { DashboardView } from './views/DashboardView';
import { TaskWorkflowView } from './views/TaskWorkflowView';
import { AccountsView } from './views/AccountsView';
import { CpaManagementView } from './views/CpaManagementView';
import { SettingsView } from './views/SettingsView';

const TABS = {
  ZH: [
    { id: 'dashboard', label: '宏观监控', icon: LayoutDashboard },
    { id: 'tasks', label: '任务调度', icon: ListTodo },
    { id: 'accounts', label: '资产库管理', icon: Users },
    { id: 'cpa', label: '外部节点调控', icon: Network },
    { id: 'settings', label: '核心系统配置', icon: Settings },
  ],
  EN: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'Task Workflow', icon: ListTodo },
    { id: 'accounts', label: 'Accounts', icon: Users },
    { id: 'cpa', label: 'CPA Nodes', icon: Network },
    { id: 'settings', label: 'Core Config', icon: Settings },
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [lang, setLang] = useState<'ZH' | 'EN'>('ZH');
  const [wsConnected, setWsConnected] = useState(true);

  const currentTabs = TABS[lang];

  return (
    <div className="flex h-screen bg-[#F4F4F5] text-zinc-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-zinc-200 flex flex-col shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-zinc-200">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3 shadow-sm">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <span className="font-heading font-bold text-lg tracking-tight text-zinc-900">
            {lang === 'ZH' ? 'Starshade 控制台' : 'Starshade Console'}
          </span>
        </div>
        <nav className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
          <div className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-4 px-2">
            {lang === 'ZH' ? '主菜单' : 'Main Menu'}
          </div>
          {currentTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-zinc-900 text-white shadow-md shadow-zinc-900/10'
                    : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
              >
                <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
                {tab.label}
              </button>
            );
          })}
        </nav>
        
        {/* Minimalist Environment Status */}
        <div className="p-4 border-t border-zinc-200 bg-white space-y-3 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-zinc-500">
              <Power className="w-4 h-4 mr-2" />
              <span className="text-xs font-medium">{lang === 'ZH' ? '工作状态' : 'Work Status'}</span>
            </div>
            <div className="flex items-center">
              <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${wsConnected ? 'bg-emerald-500' : 'bg-rose-500'}`} />
              <span className={`text-xs font-medium ${wsConnected ? 'text-zinc-700' : 'text-rose-600'}`}>
                {wsConnected 
                  ? (lang === 'ZH' ? '已连接' : 'Connected') 
                  : (lang === 'ZH' ? '失去连接' : 'Disconnected')}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center text-zinc-500">
              <Globe className="w-4 h-4 mr-2" />
              <span className="text-xs font-medium">{lang === 'ZH' ? '语言' : 'Language'}</span>
            </div>
            <div className="flex items-center bg-zinc-100/80 rounded-md p-0.5 border border-zinc-200/50">
              <button 
                onClick={() => setLang('ZH')}
                className={`px-2 py-1 text-[10px] font-bold rounded-sm transition-all duration-200 ${lang === 'ZH' ? 'bg-white text-zinc-900 shadow-sm ring-1 ring-zinc-200/50' : 'text-zinc-500 hover:text-zinc-700'}`}
              >
                ZH
              </button>
              <button 
                onClick={() => setLang('EN')}
                className={`px-2 py-1 text-[10px] font-bold rounded-sm transition-all duration-200 ${lang === 'EN' ? 'bg-white text-zinc-900 shadow-sm ring-1 ring-zinc-200/50' : 'text-zinc-500 hover:text-zinc-700'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-zinc-200 flex items-center px-8 justify-between shrink-0 sticky top-0 z-10">
          <h1 className="text-xl font-heading font-bold text-zinc-900 tracking-tight">
            {currentTabs.find(t => t.id === activeTab)?.label}
          </h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-zinc-900">{lang === 'ZH' ? '管理员' : 'Admin User'}</div>
                <div className="text-xs font-medium text-zinc-500">{lang === 'ZH' ? '系统操作员' : 'System Operator'}</div>
              </div>
              <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-white">
                A
              </div>
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-7xl mx-auto space-y-8 pb-12">
            {activeTab === 'dashboard' && <DashboardView lang={lang} />}
            {activeTab === 'tasks' && <TaskWorkflowView lang={lang} />}
            {activeTab === 'accounts' && <AccountsView lang={lang} />}
            {activeTab === 'cpa' && <CpaManagementView lang={lang} />}
            {activeTab === 'settings' && <SettingsView lang={lang} />}
          </div>
        </div>
      </main>
    </div>
  );
}
