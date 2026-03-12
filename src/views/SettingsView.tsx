import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Settings, Save, Globe, Clock, Zap, AlertTriangle, Info } from 'lucide-react';

export function SettingsView({ lang }: { lang: 'ZH' | 'EN' }) {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card className="border-zinc-200 shadow-sm">
        <CardHeader className="pb-4 border-b border-zinc-100 bg-zinc-50/50">
          <CardTitle className="flex items-center text-zinc-900">
            <Settings className="w-5 h-5 mr-2 text-blue-600" />
            {lang === 'ZH' ? '核心系统配置' : 'Core System Configuration'}
          </CardTitle>
          <CardDescription className="text-zinc-500 font-medium">
            {lang === 'ZH' ? '管理全局参数和核心系统配置。修改高危配置可能导致服务短暂不可用。' : 'Manage global parameters and core system configurations. Modifying high-risk settings may cause brief service unavailability.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 pt-8">
          
          {/* Proxy URL */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-zinc-900 flex items-center">
              <Globe className="w-4 h-4 mr-2 text-zinc-400" />
              {lang === 'ZH' ? '全局出网网关' : 'Global Egress Gateway'}
            </label>
            <p className="text-xs text-zinc-500 font-medium mb-2">
              {lang === 'ZH' ? '所有出站请求的全局代理端点。' : 'Global proxy endpoint for all outbound requests.'}
            </p>
            <Input 
              defaultValue="socks5://127.0.0.1:1080" 
              className="bg-zinc-50 border-zinc-200 focus:bg-white transition-colors shadow-sm max-w-md" 
            />
            <div className="flex items-center text-xs text-amber-600 mt-2 bg-amber-50 px-3 py-2 rounded-md max-w-md border border-amber-100">
              <AlertTriangle className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
              <span>{lang === 'ZH' ? '高危操作：修改将导致所有进行中的任务立即重连，可能引发短时错误尖峰。' : 'High Risk: Modification will cause all ongoing tasks to reconnect immediately, potentially causing a brief error spike.'}</span>
            </div>
          </div>

          <div className="h-px bg-zinc-100 w-full"></div>

          {/* Timeout Threshold */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-zinc-900 flex items-center">
              <Clock className="w-4 h-4 mr-2 text-zinc-400" />
              {lang === 'ZH' ? '请求生命周期阈值' : 'Request Lifecycle Threshold'}
            </label>
            <p className="text-xs text-zinc-500 font-medium mb-2">
              {lang === 'ZH' ? '单次网络请求中止前的最大存活时间（毫秒）。' : 'Maximum survival time in milliseconds before a single network request is aborted.'}
            </p>
            <div className="flex items-center space-x-3">
              <Input 
                type="number" 
                defaultValue="30000" 
                className="bg-zinc-50 border-zinc-200 focus:bg-white transition-colors shadow-sm w-32" 
              />
              <span className="text-sm font-medium text-zinc-500">ms</span>
            </div>
            <div className="flex items-center text-xs text-blue-600 mt-2">
              <Info className="w-3.5 h-3.5 mr-1.5" />
              <span>{lang === 'ZH' ? '推荐值: 30000ms。过低会导致大面积超时误判。' : 'Recommended: 30000ms. Too low will cause widespread false timeout judgments.'}</span>
            </div>
          </div>

          <div className="h-px bg-zinc-100 w-full"></div>

          {/* Max Concurrency */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-zinc-900 flex items-center">
              <Zap className="w-4 h-4 mr-2 text-zinc-400" />
              {lang === 'ZH' ? '全局并发水位' : 'Global Concurrency Watermark'}
            </label>
            <p className="text-xs text-zinc-500 font-medium mb-2">
              {lang === 'ZH' ? '整个系统并发任务的绝对物理上限，优先级高于单任务配置。' : 'Absolute physical upper limit for concurrent tasks across the entire system. Overrides single-task configs.'}
            </p>
            <Input 
              type="number" 
              defaultValue="500" 
              className="bg-zinc-50 border-zinc-200 focus:bg-white transition-colors shadow-sm w-32" 
            />
            <div className="flex items-center text-xs text-amber-600 mt-2 bg-amber-50 px-3 py-2 rounded-md max-w-md border border-amber-100">
              <AlertTriangle className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
              <span>{lang === 'ZH' ? '风险提示：过高可能导致宿主机 OOM 或触发目标节点 IP 封禁策略。' : 'Risk Warning: Too high may cause host OOM or trigger target node IP ban policies.'}</span>
            </div>
          </div>

          <div className="pt-6 flex justify-end">
            <Button className="bg-red-600 hover:bg-red-700 text-white shadow-md shadow-red-600/20 px-8 transition-colors">
              <Save className="w-4 h-4 mr-2" /> {lang === 'ZH' ? '应用并重启相关服务' : 'Apply & Restart Services'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
