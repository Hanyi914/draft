import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Network, Key, Shield, Activity, Save, RefreshCw, CheckCircle2, XCircle, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const NODES_DATA = Array.from({ length: 32 }).map((_, i) => {
  const idNum = i + 1;
  return {
    id: `node-region-${idNum}`,
    name: `Node Region ${idNum}`,
    status: i % 5 === 0 ? 'dead' : 'alive',
    resource: Math.floor(Math.random() * 100),
    resetTime: `2026-03-11 00:00:00`,
    lastProbe: { ZH: `${Math.floor(Math.random() * 60)} 分钟前`, EN: `${Math.floor(Math.random() * 60)} mins ago` }
  };
});

export function CpaManagementView({ lang }: { lang: 'ZH' | 'EN' }) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalItems = NODES_DATA.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const currentData = NODES_DATA.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Auth Credentials */}
        <Card className="border-zinc-200/80 shadow-sm">
          <CardHeader className="pb-4 border-b border-zinc-100 bg-zinc-50/50">
            <CardTitle className="flex items-center text-zinc-900">
              <Key className="w-5 h-5 mr-2 text-blue-500" />
              {lang === 'ZH' ? '全局鉴权网关' : 'Global Auth Gateway'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">{lang === 'ZH' ? 'RPC 通信端点 (Endpoint)' : 'RPC Endpoint'}</label>
              <Input defaultValue="https://api.external-cpa.com/v1" className="bg-zinc-50 border-zinc-200 focus:bg-white transition-colors shadow-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">{lang === 'ZH' ? '高权限安全令牌 (Bearer Token)' : 'High-Privilege Token'}</label>
              <Input type="password" defaultValue="••••••••••••••••" className="bg-zinc-50 border-zinc-200 focus:bg-white transition-colors shadow-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">{lang === 'ZH' ? '伪装客户端指纹 (User Agent)' : 'Camouflage Fingerprint (UA)'}</label>
              <Input defaultValue="AdminConsole/1.0 (Macintosh; Intel Mac OS X 10_15_7)" className="bg-zinc-50 border-zinc-200 focus:bg-white transition-colors shadow-sm" />
            </div>
            <div className="pt-2 flex justify-end">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/20">
                <Save className="w-4 h-4 mr-2" /> {lang === 'ZH' ? '持久化凭证并重连' : 'Persist & Reconnect'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Probe Params */}
        <Card className="border-zinc-200/80 shadow-sm">
          <CardHeader className="pb-4 border-b border-zinc-100 bg-zinc-50/50">
            <CardTitle className="flex items-center text-zinc-900">
              <Shield className="w-5 h-5 mr-2 text-blue-500" />
              {lang === 'ZH' ? '节点探活策略' : 'Node Probe Strategy'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700">{lang === 'ZH' ? '探活作用域' : 'Probe Scope'}</label>
                <select className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm text-zinc-700 transition-all">
                  <option>{lang === 'ZH' ? '全局 (Global)' : 'Global'}</option>
                  <option>{lang === 'ZH' ? '区域 (Regional)' : 'Regional'}</option>
                  <option>{lang === 'ZH' ? '本地 (Local)' : 'Local'}</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700">{lang === 'ZH' ? '数据回传通道' : 'Data Backhaul Channel'}</label>
                <select className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm text-zinc-700 transition-all">
                  <option>{lang === 'ZH' ? '通道 A (Channel A)' : 'Channel A'}</option>
                  <option>{lang === 'ZH' ? '通道 B (Channel B)' : 'Channel B'}</option>
                  <option>{lang === 'ZH' ? '通道 C (Channel C)' : 'Channel C'}</option>
                </select>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">{lang === 'ZH' ? '探活并发水位 (Min/Max)' : 'Probe Concurrency Watermark'}</label>
              <div className="flex items-center space-x-2">
                <Input type="number" defaultValue="10" className="w-24 bg-zinc-50 border-zinc-200 focus:bg-white shadow-sm" />
                <span className="text-zinc-400 font-medium">-</span>
                <Input type="number" defaultValue="100" className="w-24 bg-zinc-50 border-zinc-200 focus:bg-white shadow-sm" />
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <input type="checkbox" id="retryFailed" className="w-4 h-4 text-blue-600 bg-white border-zinc-300 rounded focus:ring-blue-500" defaultChecked />
              <label htmlFor="retryFailed" className="text-sm font-medium text-zinc-700 cursor-pointer">
                {lang === 'ZH' ? '启用失败重试补偿' : 'Enable Failure Retry Compensation'}
              </label>
            </div>
            
            <div className="pt-4 flex justify-end">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/20">
                <Save className="w-4 h-4 mr-2" /> {lang === 'ZH' ? '下发探活策略' : 'Issue Probe Strategy'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Node Attributes Table */}
      <Card className="border-zinc-200/80 shadow-sm">
        <CardHeader className="pb-4 border-b border-zinc-100 bg-zinc-50/50 flex flex-row items-center justify-between">
          <CardTitle className="flex items-center text-zinc-900">
            <Network className="w-5 h-5 mr-2 text-blue-500" />
            {lang === 'ZH' ? '外部节点拓扑状态' : 'External Node Topology Status'}
          </CardTitle>
          <Button variant="outline" size="sm" className="bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50 shadow-sm">
            <RefreshCw className="w-4 h-4 mr-2" /> {lang === 'ZH' ? '强制拉取最新拓扑' : 'Force Pull Latest Topology'}
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-zinc-500 uppercase bg-zinc-50 border-b border-zinc-200">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">{lang === 'ZH' ? '节点逻辑标识' : 'Node Logical Identifier'}</th>
                  <th scope="col" className="px-6 py-4 font-semibold">{lang === 'ZH' ? '探活健康度' : 'Probe Health'}</th>
                  <th scope="col" className="px-6 py-4 font-semibold">{lang === 'ZH' ? '节点负载水位' : 'Node Load Watermark'}</th>
                  <th scope="col" className="px-6 py-4 font-semibold">{lang === 'ZH' ? '配额重置周期' : 'Quota Reset Cycle'}</th>
                  <th scope="col" className="px-6 py-4 font-semibold">{lang === 'ZH' ? '最后一次心跳' : 'Last Heartbeat'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {currentData.map((node) => (
                  <tr key={node.id} className="bg-white hover:bg-zinc-50/80 transition-colors">
                    <td className="px-6 py-4 font-medium text-zinc-900 flex items-center">
                      <Activity className="w-4 h-4 mr-2 text-zinc-400" />
                      {node.name}
                    </td>
                    <td className="px-6 py-4">
                      {node.status === 'alive' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                          <CheckCircle2 className="w-3 h-3 mr-1" /> {lang === 'ZH' ? '健康/就绪' : 'Healthy/Ready'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200/60">
                          <XCircle className="w-3 h-3 mr-1" /> {lang === 'ZH' ? '熔断/不可达' : 'Broken/Unreachable'}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-full bg-zinc-100 rounded-full h-2 mr-2 border border-zinc-200/50">
                          <div 
                            className={`h-2 rounded-full ${node.resource > 80 ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]' : node.resource > 50 ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'}`} 
                            style={{ width: `${node.resource}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-medium text-zinc-600 w-8">{node.resource}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-zinc-500 font-mono text-xs">{node.resetTime}</td>
                    <td className="px-6 py-4 text-zinc-500 font-mono text-xs">{typeof node.lastProbe === 'string' ? node.lastProbe : node.lastProbe[lang]}</td>
                  </tr>
                ))}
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
