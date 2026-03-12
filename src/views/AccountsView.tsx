import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Users, Search, Filter, CheckCircle2, XCircle, Trash2, RefreshCw, Plus, MoreHorizontal, ChevronDown, ChevronUp, Shield, Key, Activity, Server, Clock, Terminal, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, RotateCw } from 'lucide-react';

const ACCOUNTS_DATA = Array.from({ length: 45 }).map((_, i) => {
  const idNum = i + 1;
  return {
    id: `user${idNum}@example.com`,
    username: `admin_user${idNum}`,
    password: '••••••••••••',
    status: i % 4 === 0 ? 'dead' : 'alive',
    group: i % 3 === 0 ? { ZH: '高级代理', EN: 'Premium Proxy' } : i % 3 === 1 ? { ZH: '免费层', EN: 'Free Tier' } : { ZH: '内部服务', EN: 'Internal Service' },
    quotaUsed: Math.floor(Math.random() * 5000),
    quotaTotal: 5000,
    latency: i % 4 === 0 ? { ZH: '超时', EN: 'Timeout' } : { ZH: `${Math.floor(Math.random() * 100)}ms`, EN: `${Math.floor(Math.random() * 100)}ms` },
    lastUpdated: `2026-03-10 14:${(i % 60).toString().padStart(2, '0')}:00`,
    ip: `192.168.1.${100 + i}`
  };
});

export function AccountsView({ lang }: { lang: 'ZH' | 'EN' }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([]);
  const [expandedRows, setExpandedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter data
  const filteredData = ACCOUNTS_DATA.filter(account => {
    const matchesSearch = account.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          account.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (typeof account.ip === 'string' ? account.ip.includes(searchTerm) : false);
    const matchesStatus = selectedStatus === 'all' || account.status === selectedStatus;
    const groupStr = typeof account.group === 'string' ? account.group : account.group.ZH;
    const matchesGroup = selectedGroup === 'all' || groupStr === selectedGroup || (selectedGroup === 'Premium Proxy' && groupStr === '高级代理') || (selectedGroup === 'Free Tier' && groupStr === '免费层') || (selectedGroup === 'Internal Service' && groupStr === '内部服务');
    return matchesSearch && matchesStatus && matchesGroup;
  });

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const currentData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const toggleSelectAll = () => {
    if (selectedAccounts.length === currentData.length) {
      setSelectedAccounts([]);
    } else {
      setSelectedAccounts(currentData.map(a => a.id));
    }
  };

  const toggleSelect = (id: string) => {
    if (selectedAccounts.includes(id)) {
      setSelectedAccounts(selectedAccounts.filter(a => a !== id));
    } else {
      setSelectedAccounts([...selectedAccounts, id]);
    }
  };

  const toggleExpand = (id: string) => {
    if (expandedRows.includes(id)) {
      setExpandedRows(expandedRows.filter(rowId => rowId !== id));
    } else {
      setExpandedRows([...expandedRows, id]);
    }
  };

  const stats = [
    { label: lang === 'ZH' ? '全局资产水位' : 'Global Asset Watermark', value: '12,450', color: 'text-blue-400', bg: 'bg-[#151619]', border: 'border-blue-500/20' },
    { label: lang === 'ZH' ? '健康/就绪节点' : 'Healthy/Ready Nodes', value: '10,200', color: 'text-emerald-400', bg: 'bg-[#151619]', border: 'border-emerald-500/20' },
    { label: lang === 'ZH' ? '熔断/离线节点' : 'Broken/Offline Nodes', value: '2,250', color: 'text-rose-400', bg: 'bg-[#151619]', border: 'border-rose-500/20' },
    { label: lang === 'ZH' ? '逻辑集群拓扑' : 'Logical Cluster Topology', value: '15', color: 'text-amber-400', bg: 'bg-[#151619]', border: 'border-amber-500/20' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Row: Asset Snapshot - Redesigned for Technical Dashboard feel */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className={`border ${stat.border} shadow-sm bg-white overflow-hidden relative group`}>
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 ${stat.bg}`}></div>
            <CardContent className="p-5 flex items-center relative z-10">
              <div className={`w-12 h-12 rounded-xl bg-zinc-50 flex items-center justify-center mr-4 shrink-0 border border-zinc-100`}>
                <Users className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <div className="text-2xl font-bold text-zinc-900 font-mono tracking-tight">{stat.value}</div>
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-0.5">{stat.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content: Search & Data Grid */}
      <Card className="border-zinc-200 shadow-sm overflow-hidden">
        <CardHeader className="pb-4 border-b border-zinc-100 bg-zinc-50/80">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <CardTitle className="text-zinc-900 flex items-center text-sm uppercase tracking-wider font-semibold">
              <Server className="w-4 h-4 mr-2 text-blue-600" />
              {lang === 'ZH' ? '全局资产池拓扑' : 'Global Asset Pool Topology'}
            </CardTitle>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50 shadow-sm text-xs h-8">
                <Plus className="w-3.5 h-3.5 mr-1.5" /> {lang === 'ZH' ? '资产热注入' : 'Hot Injection'}
              </Button>
              <Button variant="outline" size="sm" className="bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50 shadow-sm text-xs h-8">
                <RefreshCw className="w-3.5 h-3.5 mr-1.5" /> {lang === 'ZH' ? '强制状态对齐' : 'Force State Alignment'}
              </Button>
              <Button variant="destructive" size="sm" className="shadow-sm shadow-red-500/20 text-xs h-8">
                <Trash2 className="w-3.5 h-3.5 mr-1.5" /> {lang === 'ZH' ? '执行批量熔断' : 'Batch Circuit Break'}
              </Button>
            </div>
          </div>
          
          {/* Redesigned Filters */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mt-5">
            <div className="relative md:col-span-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <Input 
                placeholder={lang === 'ZH' ? "通过 UUID、IP 或指纹检索..." : "Search by UUID, IP, or Fingerprint..."}
                className="pl-9 bg-white border-zinc-200 focus:border-blue-500 focus:ring-blue-500 transition-colors shadow-sm h-9 text-sm font-mono"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="md:col-span-3">
              <select 
                className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm text-zinc-700 font-medium"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">{lang === 'ZH' ? '状态: 全部' : 'Status: All'}</option>
                <option value="alive">{lang === 'ZH' ? '状态: 活跃/就绪' : 'Status: Active/Ready'}</option>
                <option value="dead">{lang === 'ZH' ? '状态: 熔断/离线' : 'Status: Broken/Offline'}</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <select 
                className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm text-zinc-700 font-medium"
                value={selectedGroup}
                onChange={(e) => setSelectedGroup(e.target.value)}
              >
                <option value="all">{lang === 'ZH' ? '集群: 全部' : 'Cluster: All'}</option>
                <option value="高级代理">{lang === 'ZH' ? '高级代理' : 'Premium Proxy'}</option>
                <option value="免费层">{lang === 'ZH' ? '免费层' : 'Free Tier'}</option>
                <option value="内部服务">{lang === 'ZH' ? '内部服务' : 'Internal Service'}</option>
              </select>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="text-[11px] text-zinc-500 uppercase bg-zinc-50/50 border-b border-zinc-200 tracking-wider font-semibold">
                <tr>
                  <th scope="col" className="p-3 w-10 text-center">
                    <input 
                      type="checkbox" 
                      className="w-3.5 h-3.5 text-blue-600 bg-white border-zinc-300 rounded focus:ring-blue-500 cursor-pointer"
                      checked={selectedAccounts.length === currentData.length && currentData.length > 0}
                      onChange={toggleSelectAll}
                    />
                  </th>
                  <th scope="col" className="px-4 py-3 w-8"></th>
                  <th scope="col" className="px-4 py-3">{lang === 'ZH' ? '资产唯一标识 (UUID)' : 'Asset UUID'}</th>
                  <th scope="col" className="px-4 py-3">{lang === 'ZH' ? '健康度状态' : 'Health Status'}</th>
                  <th scope="col" className="px-4 py-3">{lang === 'ZH' ? '逻辑集群' : 'Logical Cluster'}</th>
                  <th scope="col" className="px-4 py-3">{lang === 'ZH' ? '配额消耗水位' : 'Quota Watermark'}</th>
                  <th scope="col" className="px-4 py-3 text-center w-[120px]">{lang === 'ZH' ? '操作' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {currentData.map((account) => {
                  const isExpanded = expandedRows.includes(account.id);
                  const isSelected = selectedAccounts.includes(account.id);
                  const quotaPercent = (account.quotaUsed / account.quotaTotal) * 100;
                  
                  return (
                    <React.Fragment key={account.id}>
                      {/* Main Row */}
                      <tr className={`bg-white hover:bg-zinc-50/50 transition-colors group ${isSelected ? 'bg-blue-50/30' : ''} ${isExpanded ? 'border-l-2 border-l-blue-500' : 'border-l-2 border-l-transparent'}`}>
                        <td className="p-3 text-center">
                          <input 
                            type="checkbox" 
                            className="w-3.5 h-3.5 text-blue-600 bg-white border-zinc-300 rounded focus:ring-blue-500 cursor-pointer"
                            checked={isSelected}
                            onChange={() => toggleSelect(account.id)}
                          />
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button 
                            onClick={() => toggleExpand(account.id)}
                            className="text-zinc-400 hover:text-blue-600 transition-colors p-1 rounded-md hover:bg-blue-50"
                          >
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-mono text-xs font-medium text-zinc-900">{account.id}</div>
                          <div className="text-[10px] text-zinc-400 mt-0.5 flex items-center">
                            <Activity className="w-3 h-3 mr-1" /> {typeof account.latency === 'string' ? account.latency : account.latency[lang]}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {account.status === 'alive' ? (
                            <div className="flex items-center">
                              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 shadow-[0_0_5px_rgba(16,185,129,0.5)] animate-pulse"></span>
                              <span className="text-xs font-medium text-emerald-700">{lang === 'ZH' ? '活跃/就绪' : 'Active/Ready'}</span>
                            </div>
                          ) : (
                            <div className="flex items-center">
                              <span className="w-2 h-2 rounded-full bg-rose-500 mr-2 shadow-[0_0_5px_rgba(244,63,94,0.5)]"></span>
                              <span className="text-xs font-medium text-rose-700">{lang === 'ZH' ? '熔断/离线' : 'Broken/Offline'}</span>
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-zinc-100 text-zinc-600 border border-zinc-200">
                            {typeof account.group === 'string' ? account.group : account.group[lang]}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-mono text-zinc-500">{account.quotaUsed} / {account.quotaTotal}</span>
                            <span className={`text-[10px] font-bold ${quotaPercent > 90 ? 'text-rose-600' : quotaPercent > 75 ? 'text-amber-600' : 'text-emerald-600'}`}>
                              {quotaPercent.toFixed(0)}%
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${quotaPercent > 90 ? 'bg-rose-500' : quotaPercent > 75 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                              style={{ width: `${quotaPercent}%` }}
                            ></div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md" title={lang === 'ZH' ? '替换' : 'Replace'}>
                              <RefreshCw className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-amber-600 hover:text-amber-700 hover:bg-amber-50 rounded-md" title={lang === 'ZH' ? '替换并重启' : 'Replace & Restart'}>
                              <RotateCw className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-md" title={lang === 'ZH' ? '删除账户' : 'Delete Account'}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                      
                      {/* Expanded Details Row */}
                      {isExpanded && (
                        <tr className="bg-zinc-50/50 border-b border-zinc-200">
                          <td colSpan={7} className="p-0">
                            <div className="px-12 py-4 grid grid-cols-1 md:grid-cols-3 gap-6 animate-in slide-in-from-top-2 duration-200">
                              
                              {/* Credentials Block */}
                              <div className="space-y-3">
                                <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center">
                                  <Shield className="w-3 h-3 mr-1.5" /> {lang === 'ZH' ? '鉴权凭证矩阵' : 'Auth Credential Matrix'}
                                </h4>
                                <div className="bg-white border border-zinc-200 rounded-md p-3 space-y-2 shadow-sm">
                                  <div className="flex justify-between items-center">
                                    <span className="text-xs text-zinc-500">{lang === 'ZH' ? '用户名' : 'Username'}</span>
                                    <span className="font-mono text-xs font-medium text-zinc-900 bg-zinc-100 px-1.5 py-0.5 rounded select-all">{account.username}</span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-xs text-zinc-500">{lang === 'ZH' ? '密码' : 'Password'}</span>
                                    <div className="flex items-center group/pwd cursor-pointer">
                                      <span className="font-mono text-xs font-medium text-zinc-900 bg-zinc-100 px-1.5 py-0.5 rounded group-hover/pwd:hidden">{account.password}</span>
                                      <span className="font-mono text-xs font-medium text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded hidden group-hover/pwd:inline-block select-all">P@ssw0rd123!</span>
                                      <Key className="w-3 h-3 ml-1.5 text-zinc-400 group-hover/pwd:text-blue-500" />
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Network Info Block */}
                              <div className="space-y-3">
                                <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest flex items-center">
                                  <Activity className="w-3 h-3 mr-1.5" /> {lang === 'ZH' ? '网络与遥测数据' : 'Network & Telemetry Data'}
                                </h4>
                                <div className="bg-white border border-zinc-200 rounded-md p-3 space-y-2 shadow-sm">
                                  <div className="flex justify-between items-center">
                                    <span className="text-xs text-zinc-500">{lang === 'ZH' ? '分配 IP' : 'Assigned IP'}</span>
                                    <span className="font-mono text-xs font-medium text-zinc-900">{typeof account.ip === 'string' ? account.ip : account.ip[lang]}</span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-xs text-zinc-500">{lang === 'ZH' ? '最后同步' : 'Last Sync'}</span>
                                    <span className="font-mono text-[10px] text-zinc-500 flex items-center">
                                      <Clock className="w-3 h-3 mr-1" /> {account.lastUpdated}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Action Block */}
                              <div className="space-y-3 flex flex-col justify-end">
                                <Button variant="outline" size="sm" className="w-full justify-start text-xs h-8 bg-white border-zinc-200">
                                  <Terminal className="w-3.5 h-3.5 mr-2 text-zinc-400" /> {lang === 'ZH' ? '提取底层执行日志' : 'Extract Raw Execution Logs'}
                                </Button>
                                <Button variant="outline" size="sm" className="w-full justify-start text-xs h-8 bg-white border-zinc-200 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                                  <RefreshCw className="w-3.5 h-3.5 mr-2" /> {lang === 'ZH' ? '触发强制鉴权刷新' : 'Trigger Force Auth Refresh'}
                                </Button>
                              </div>

                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-200 bg-zinc-50/50">
            <div className="text-xs text-zinc-500 font-medium">
              {lang === 'ZH' 
                ? `显示 ${(currentPage - 1) * itemsPerPage + 1} 到 ${Math.min(currentPage * itemsPerPage, totalItems)} 项，共 ${totalItems} 项` 
                : `Showing ${(currentPage - 1) * itemsPerPage + 1} to ${Math.min(currentPage * itemsPerPage, totalItems)} of ${totalItems} entries`}
            </div>
            <div className="flex items-center space-x-1.5">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(p => Math.max(1, p - 10))} 
                disabled={currentPage === 1}
                className="h-8 px-2 text-zinc-600 bg-white border-zinc-200 hover:bg-zinc-100"
                title={lang === 'ZH' ? '前10页' : 'Previous 10 Pages'}
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))} 
                disabled={currentPage === 1}
                className="h-8 px-2 text-zinc-600 bg-white border-zinc-200 hover:bg-zinc-100"
                title={lang === 'ZH' ? '上一页' : 'Previous Page'}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              
              <div className="flex items-center justify-center min-w-[4rem] text-xs font-medium text-zinc-700">
                {currentPage} / {totalPages}
              </div>

              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} 
                disabled={currentPage === totalPages}
                className="h-8 px-2 text-zinc-600 bg-white border-zinc-200 hover:bg-zinc-100"
                title={lang === 'ZH' ? '下一页' : 'Next Page'}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 10))} 
                disabled={currentPage === totalPages}
                className="h-8 px-2 text-zinc-600 bg-white border-zinc-200 hover:bg-zinc-100"
                title={lang === 'ZH' ? '后10页' : 'Next 10 Pages'}
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
