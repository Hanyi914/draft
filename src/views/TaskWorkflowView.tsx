import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { GraphicalAdjuster } from '../components/ui/GraphicalAdjuster';
import { Play, Square, Terminal, ShieldAlert, Cpu, Gauge, Activity, Clock, Zap, Layers, CheckCircle2, XCircle, AlertTriangle, List } from 'lucide-react';

interface LogEntry {
  id: string;
  type: 'info' | 'error' | 'success' | 'warn';
  message: string;
  timestamp: string;
  code?: string;
}

export function TaskWorkflowView({ lang }: { lang: 'ZH' | 'EN' }) {
  const [targetCount, setTargetCount] = useState(1000);
  const [concurrency, setConcurrency] = useState(50);
  const [isRunning, setIsRunning] = useState(false);
  const [showAbortConfirm, setShowAbortConfirm] = useState(false);
  const [abortConfirmText, setAbortConfirmText] = useState('');
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: 'init', type: 'info', message: lang === 'ZH' ? '系统已初始化。准备执行任务。' : 'System initialized. Ready for task execution.', timestamp: new Date().toLocaleTimeString() }
  ]);
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setProgress(p => {
          const next = p + (Math.random() * 2);
          if (next >= 100) {
            setIsRunning(false);
            addLog('success', lang === 'ZH' ? '任务成功完成。' : 'Task completed successfully.', 'SYS_DONE');
            return 100;
          }
          return next;
        });
        
        // Randomly generate some logs while running
        if (Math.random() > 0.8) {
          addLog('info', lang === 'ZH' ? `已处理 ${Math.floor(Math.random() * 50)} 个项目的批次。` : `Processed batch of ${Math.floor(Math.random() * 50)} items.`);
        }
        if (Math.random() > 0.95) {
          addLog('warn', lang === 'ZH' ? '在节点 beta-2 上检测到高延迟。' : 'High latency detected on node beta-2.', 'WARN_LATENCY');
        }
      }, 1000);
    } else if (!isRunning && progress > 0 && progress < 100) {
      // Aborted state
    } else if (!isRunning && progress === 100) {
      // Done state
    } else {
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [isRunning, progress, lang]);

  const handleStart = () => {
    setIsRunning(true);
    setProgress(0);
    setLogs([]);
    addLog('info', lang === 'ZH' ? `任务已启动: 目标数量=${targetCount}, 线程数量=${concurrency}` : `Task started: Target=${targetCount}, Concurrency=${concurrency}`);
    setTimeout(() => addLog('info', lang === 'ZH' ? '正在分配资源并预热线程...' : 'Allocating resources and warming up threads...'), 500);
    setTimeout(() => addLog('info', lang === 'ZH' ? '正在连接外部节点...' : 'Connecting to external nodes...'), 1200);
    setTimeout(() => addLog('error', lang === 'ZH' ? '节点 alpha-7 连接超时' : 'Connection timeout on node alpha-7', 'ERR_TIMEOUT_01'), 2500);
  };

  const handleAbort = () => {
    if (abortConfirmText === 'ABORT') {
      setIsRunning(false);
      setShowAbortConfirm(false);
      setAbortConfirmText('');
      addLog('error', lang === 'ZH' ? '任务被用户强制中止。' : 'Task forcefully aborted by user.', 'SYS_ABORT');
    }
  };

  const addLog = (type: LogEntry['type'], message: string, code?: string) => {
    setLogs(prev => [...prev, {
      id: Math.random().toString(36).substring(7),
      type,
      message,
      timestamp: new Date().toLocaleTimeString(),
      code
    }]);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Left Column: Controls (4/12) */}
      <div className="xl:col-span-4 space-y-6">
        <Card className="border-zinc-200/80 shadow-sm overflow-hidden">
          <div className="bg-zinc-50 border-b border-zinc-100 px-6 py-4 flex items-center justify-between">
            <h3 className="font-semibold text-zinc-900 flex items-center text-sm uppercase tracking-wider">
              <Layers className="w-4 h-4 mr-2 text-blue-500" />
              {lang === 'ZH' ? '调度策略配置' : 'Scheduling Strategy'}
            </h3>
            <span className="flex h-2 w-2 relative">
              <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${isRunning ? 'bg-emerald-400 animate-ping' : 'bg-zinc-300'}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${isRunning ? 'bg-emerald-500' : 'bg-zinc-400'}`}></span>
            </span>
          </div>
          <CardContent className="p-6 space-y-8">
            {/* Target Count Slider */}
            <div className="space-y-1">
              <GraphicalAdjuster
                label={lang === 'ZH' ? "目标资产池容量" : "Target Asset Pool Capacity"}
                icon={<Activity className="w-4 h-4" />}
                value={targetCount}
                onChange={setTargetCount}
                min={100}
                max={10000}
                step={100}
                disabled={isRunning}
                formatValue={(v) => v.toLocaleString()}
              />
              <div className="flex justify-between text-[10px] font-medium text-zinc-500 px-1">
                <span>{lang === 'ZH' ? '预估内存消耗:' : 'Est. Memory:'} ~{(targetCount * 0.025).toFixed(1)}MB</span>
                <span>{lang === 'ZH' ? '可用资产:' : 'Available:'} 12,450</span>
              </div>
            </div>

            {/* Concurrency Slider */}
            <div className="space-y-1">
              <GraphicalAdjuster
                label={lang === 'ZH' ? "调度并发线程数" : "Scheduling Concurrent Threads"}
                icon={<Cpu className="w-4 h-4" />}
                value={concurrency}
                onChange={setConcurrency}
                min={1}
                max={200}
                step={1}
                disabled={isRunning}
              />
              <div className="flex justify-between text-[10px] font-medium px-1">
                <span className={concurrency > 150 ? 'text-amber-600' : 'text-zinc-500'}>
                  {lang === 'ZH' ? '宿主机负载预测:' : 'Host Load Est.:'} {Math.min(99, Math.floor((concurrency / 200) * 100))}%
                </span>
                <span className="text-zinc-500">{lang === 'ZH' ? '全局上限:' : 'Global Limit:'} 500</span>
              </div>
            </div>
            
            <div className="pt-2">
              {!isRunning ? (
                <button 
                  onClick={handleStart} 
                  className="w-full relative group overflow-hidden rounded-lg bg-blue-600 px-4 py-3 text-white shadow-[0_4px_14px_0_rgb(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] hover:bg-blue-700 transition-all duration-200"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                  <span className="relative flex items-center justify-center font-semibold tracking-wide">
                    <Play className="w-5 h-5 mr-2 fill-current" /> {lang === 'ZH' ? '下发调度指令' : 'Issue Scheduling Directive'}
                  </span>
                </button>
              ) : (
                <button 
                  onClick={() => setShowAbortConfirm(true)} 
                  className="w-full rounded-lg bg-white border-2 border-rose-500 px-4 py-3 text-rose-600 font-semibold tracking-wide hover:bg-rose-50 transition-colors flex items-center justify-center shadow-sm"
                >
                  <Square className="w-5 h-5 mr-2 fill-current" /> {lang === 'ZH' ? '强制熔断任务' : 'Force Circuit Break'}
                </button>
              )}
            </div>
          </CardContent>
        </Card>

        {showAbortConfirm && (
          <div className="rounded-xl border border-rose-200 bg-rose-50/80 p-5 shadow-sm animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex items-start mb-4">
              <div className="bg-rose-100 p-2 rounded-full mr-3 shrink-0">
                <ShieldAlert className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-rose-900">{lang === 'ZH' ? '高危操作：强制熔断' : 'High Risk: Force Circuit Break'}</h4>
                <p className="text-xs text-rose-700 mt-1 leading-relaxed">
                  {lang === 'ZH' ? '您即将向所有工作节点发送 SIGKILL 信号。这可能导致正在写入的数据损坏或资产状态异常。输入' : 'You are about to send SIGKILL to all worker nodes. This may result in data corruption or abnormal asset states. Type'} <strong className="font-mono bg-rose-200 px-1.5 py-0.5 rounded text-rose-900 select-all">ABORT</strong> {lang === 'ZH' ? '以确认执行。' : 'to confirm execution.'}
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <Input 
                value={abortConfirmText}
                onChange={(e) => setAbortConfirmText(e.target.value)}
                placeholder={lang === 'ZH' ? '输入 ABORT' : 'Type ABORT'}
                className="border-rose-300 focus-visible:ring-rose-500 bg-white font-mono uppercase"
              />
              <div className="flex space-x-3">
                <Button 
                  variant="destructive" 
                  className="flex-1 font-bold shadow-sm"
                  disabled={abortConfirmText !== 'ABORT'}
                  onClick={handleAbort}
                >
                  {lang === 'ZH' ? '确认' : 'Confirm'}
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1 border-rose-200 text-rose-700 hover:bg-rose-100"
                  onClick={() => {
                    setShowAbortConfirm(false);
                    setAbortConfirmText('');
                  }}
                >
                  {lang === 'ZH' ? '取消' : 'Cancel'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right Column: Telemetry & Logs (8/12) */}
      <div className="xl:col-span-8 flex flex-col space-y-6">
        {/* Telemetry Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-zinc-200/80 shadow-sm overflow-hidden">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">{lang === 'ZH' ? '全局调度水位' : 'Global Scheduling Watermark'}</p>
                <div className="text-2xl font-bold text-zinc-900 font-mono">
                  {progress.toFixed(1)}%
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                <Gauge className="w-5 h-5 text-blue-600" />
              </div>
            </CardContent>
            <div className="h-1.5 w-full bg-zinc-100">
              <div 
                className="h-full bg-blue-500 transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </Card>
          
          <Card className="border-zinc-200/80 shadow-sm">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">{lang === 'ZH' ? '活跃调度句柄' : 'Active Scheduling Handles'}</p>
                <div className="text-2xl font-bold text-zinc-900 font-mono">
                  {isRunning ? concurrency : 0}
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                <Zap className="w-5 h-5 text-emerald-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-zinc-200/80 shadow-sm">
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">{lang === 'ZH' ? '任务生命周期预估' : 'Task Lifecycle Estimation'}</p>
                <div className="text-2xl font-bold text-zinc-900 font-mono">
                  {isRunning ? '01:42' : '--:--'}
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Graphical Event Log Viewer */}
        <Card className="flex-1 flex flex-col border-zinc-200/80 shadow-sm overflow-hidden min-h-[500px] bg-zinc-50/50">
          <div className="bg-white border-b border-zinc-200 px-5 py-4 flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-2">
              <List className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-semibold text-zinc-900 uppercase tracking-wider">{lang === 'ZH' ? '系统调度追踪日志' : 'System Scheduling Trace Logs'}</span>
            </div>
            <div className="flex space-x-2">
               <span className="text-xs font-medium text-zinc-500 bg-zinc-100 px-2.5 py-1 rounded-full border border-zinc-200">
                 {logs.length} {lang === 'ZH' ? '条记录' : 'Records'}
               </span>
            </div>
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-zinc-200 scrollbar-track-transparent">
            {logs.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-zinc-400">
                <Activity className="w-12 h-12 mb-3 text-zinc-200" />
                <p className="text-sm font-medium">{lang === 'ZH' ? '等待任务启动...' : 'Waiting for task to start...'}</p>
              </div>
            ) : (
              <>
                {logs.map((log) => {
                  let Icon = Activity;
                  let colorClass = 'text-blue-500 bg-blue-50 border-blue-100';
                  let borderClass = 'border-l-blue-500';

                  if (log.type === 'success') {
                    Icon = CheckCircle2;
                    colorClass = 'text-emerald-600 bg-emerald-50 border-emerald-100';
                    borderClass = 'border-l-emerald-500';
                  } else if (log.type === 'warn') {
                    Icon = AlertTriangle;
                    colorClass = 'text-amber-600 bg-amber-50 border-amber-100';
                    borderClass = 'border-l-amber-500';
                  } else if (log.type === 'error') {
                    Icon = XCircle;
                    colorClass = 'text-rose-600 bg-rose-50 border-rose-100';
                    borderClass = 'border-l-rose-500';
                  }

                  const getLogTypeLabel = (type: string) => {
                    if (lang === 'ZH') {
                      return type === 'info' ? '系统消息' : type === 'success' ? '执行成功' : type === 'warn' ? '系统警告' : '执行异常';
                    } else {
                      return type === 'info' ? 'System Info' : type === 'success' ? 'Success' : type === 'warn' ? 'Warning' : 'Error';
                    }
                  };

                  return (
                    <div key={log.id} className={`bg-white rounded-lg border border-zinc-200 border-l-4 ${borderClass} p-3 shadow-sm flex items-start space-x-3 hover:shadow-md transition-shadow animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                      <div className={`p-2 rounded-md shrink-0 ${colorClass}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0 pt-0.5">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-zinc-700 uppercase tracking-wider">
                            {getLogTypeLabel(log.type)}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-400 flex items-center">
                            <Clock className="w-3 h-3 mr-1" /> {log.timestamp}
                          </span>
                        </div>
                        <p className="text-sm text-zinc-600 font-medium leading-relaxed break-words">
                          {log.message}
                        </p>
                        {log.code && (
                          <div className="mt-2 inline-flex items-center px-2 py-1 rounded bg-zinc-50 border border-zinc-200 text-[10px] font-mono font-bold text-zinc-500">
                            {log.code}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                <div ref={logsEndRef} />
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
