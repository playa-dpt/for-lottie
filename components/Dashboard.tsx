import React, { useState, useEffect } from 'react';
import { GETAI_TASKS } from '../constants';
import { VITaskGroup, VIProgressStats } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Check, Info, Monitor, Send, LayoutTemplate, AlertTriangle } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState<VITaskGroup[]>(GETAI_TASKS);
  const [filter, setFilter] = useState<'all' | 'A' | 'B'>('all');
  const [stats, setStats] = useState<VIProgressStats>({
    total: 0, completed: 0, percentage: 0, aCompleted: 0, aTotal: 0, bCompleted: 0, bTotal: 0
  });

  useEffect(() => {
    let total = 0;
    let completed = 0;
    let aTotal = 0, aCompleted = 0;
    let bTotal = 0, bCompleted = 0;

    tasks.forEach(group => {
      group.items.forEach(item => {
        total++;
        if (item.completed) completed++;
        if (group.type === 'A') {
          aTotal++;
          if (item.completed) aCompleted++;
        } else {
          bTotal++;
          if (item.completed) bCompleted++;
        }
      });
    });

    setStats({
      total,
      completed,
      percentage: total === 0 ? 0 : Math.round((completed / total) * 100),
      aTotal,
      aCompleted,
      bTotal,
      bCompleted
    });
  }, [tasks]);

  const toggleTask = (groupIdx: number, itemIdx: number) => {
    const newTasks = [...tasks];
    newTasks[groupIdx].items[itemIdx].completed = !newTasks[groupIdx].items[itemIdx].completed;
    setTasks(newTasks);
  };

  const chartData = [
    { name: 'Completed', value: stats.completed },
    { name: 'Pending', value: stats.total - stats.completed },
  ];
  const CHART_COLORS = ['#2563EB', '#E5E7EB'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Intro Context */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
        <h2 className="text-lg font-bold text-blue-900 mb-2 flex items-center">
          <span className="text-2xl mr-2">👋</span> 项目概览与控制台指南
        </h2>
        <p className="text-sm text-blue-800 leading-relaxed">
          本控制台旨在帮助项目组实时掌控“革泰”VI设计进度。左侧为基于 <strong className="font-semibold">2025.12.05最新清单</strong> 生成的动态任务板。
          右侧集成了 <strong className="font-semibold">高端PPT设计验收标准</strong>，将枯燥的文本规范转化为可视化工程图，供设计师马磊随时查阅对比。
          请重点关注 <strong className="font-semibold">PPT演示系统</strong> 的重构，这是目前提升品牌高端度的核心战役。
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* --- LEFT COLUMN: EXECUTION (7 Cols) --- */}
        <div className="xl:col-span-7 space-y-8 min-w-0">
          
          {/* Status Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
             <div className="flex justify-between items-center mb-6">
               <h3 className="font-bold text-gray-800 text-lg flex items-center">
                 <LayoutTemplate className="mr-2 text-blue-600" size={20}/> 项目完成度概览
               </h3>
               <span className={`px-3 py-1 rounded-full text-xs font-bold ${stats.percentage === 100 ? 'bg-green-600 text-white' : 'bg-green-100 text-green-800'}`}>
                 {stats.percentage}% Completed
               </span>
             </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div className="h-64 w-full relative min-w-0">
                  <ResponsiveContainer width="100%" height="100%" minWidth={100} minHeight={100}>
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        fill="#8884d8"
                        paddingAngle={0}
                        dataKey="value"
                        startAngle={90}
                        endAngle={-270}
                        stroke="none"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center Text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                     <span className="text-3xl font-bold text-gray-800">{stats.percentage}%</span>
                     <span className="text-xs text-gray-400 uppercase">Total Progress</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                     <div className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">关键里程碑</div>
                     <div className="flex justify-between items-center mb-2 pb-2 border-b border-gray-200">
                        <span className="text-sm font-medium text-gray-700">12.10 进度排期表</span>
                        <span className="text-xs text-orange-600 font-bold bg-orange-50 px-2 py-0.5 rounded">待办</span>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">12.28 最终交付</span>
                        <span className="text-xs text-red-600 font-bold bg-red-50 px-2 py-0.5 rounded">硬性红线</span>
                     </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                     <div className="bg-blue-50 p-2 rounded text-blue-700 text-center">
                       <span className="block font-bold text-lg">{stats.aCompleted}/{stats.aTotal}</span>
                       基础系统 (A类)
                     </div>
                     <div className="bg-green-50 p-2 rounded text-green-700 text-center">
                       <span className="block font-bold text-lg">{stats.bCompleted}/{stats.bTotal}</span>
                       应用系统 (B类)
                     </div>
                  </div>
                </div>
             </div>
          </div>

          {/* Interactive Task List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-[800px] overflow-hidden">
             <div className="p-4 border-b border-gray-100 bg-gray-50 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
               <h3 className="font-bold text-gray-800 text-lg flex items-center">
                  <Info className="mr-2 text-gray-400" size={18} /> 详细执行清单
               </h3>
               <div className="flex bg-white rounded-lg border border-gray-200 p-1">
                 {(['all', 'A', 'B'] as const).map((t) => (
                   <button
                    key={t}
                    onClick={() => setFilter(t)}
                    className={`px-4 py-1.5 text-xs font-bold rounded-md transition-colors ${
                      filter === t 
                        ? 'bg-blue-600 text-white shadow-sm' 
                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                   >
                     {t === 'all' ? '全部' : `${t}类`}
                   </button>
                 ))}
               </div>
             </div>

             <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
                {tasks.map((group, groupIdx) => {
                  if (filter !== 'all' && group.type !== filter) return null;
                  
                  return (
                    <div key={groupIdx} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                       <div className="flex items-center space-x-2 mb-3">
                          <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase ${
                            group.type === 'A' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                          }`}>
                            {group.type === 'A' ? '基础' : '应用'}
                          </span>
                          <h4 className="font-bold text-gray-700 text-sm">{group.category}</h4>
                       </div>
                       
                       <ul className="space-y-2 pl-2 border-l-2 border-gray-100">
                          {group.items.map((item, itemIdx) => (
                            <li 
                              key={item.id}
                              onClick={() => toggleTask(groupIdx, itemIdx)}
                              className={`
                                group flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all duration-200
                                ${item.completed 
                                  ? 'bg-gray-50 border-gray-100' 
                                  : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'
                                }
                                ${!item.completed && item.highlight ? 'border-l-4 border-l-orange-400' : ''}
                              `}
                            >
                               <div className={`
                                 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-colors border
                                 ${item.completed ? 'bg-green-500 border-green-500 text-white' : 'bg-white border-gray-300 group-hover:border-blue-400'}
                               `}>
                                 {item.completed && <Check size={12} strokeWidth={4} />}
                               </div>

                               <div className="flex-1">
                                  <div className={`text-sm font-medium transition-colors ${item.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                                    {item.text}
                                  </div>
                               </div>

                               {item.priority === 'High' && !item.completed && (
                                 <span className="text-[10px] font-bold px-2 py-0.5 bg-red-50 text-red-600 border border-red-100 rounded-full whitespace-nowrap">
                                   HIGH
                                 </span>
                               )}
                            </li>
                          ))}
                       </ul>
                    </div>
                  );
                })}
             </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN: VISUAL STANDARDS (5 Cols) --- */}
        <div className="xl:col-span-5 space-y-8 min-w-0">
           
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
              <div className="border-b border-gray-100 pb-4 mb-6">
                <h3 className="font-bold text-gray-800 text-lg flex items-center">
                  <Monitor className="mr-2 text-blue-600" size={20}/> PPT 视觉工程标准
                </h3>
                <p className="text-xs text-gray-500 mt-1">Ref: 革泰品牌VI_PPT设计验收清单_20251205.txt</p>
              </div>

              {/* 1. Safe Zone */}
              <div className="mb-8">
                 <div className="flex justify-between items-center mb-2">
                    <h4 className="text-sm font-bold text-gray-700 flex items-center">
                      <div className="w-5 h-5 bg-blue-100 text-blue-600 rounded flex items-center justify-center text-xs mr-2">1</div>
                      安全边距与栅格
                    </h4>
                    <span className="text-xs text-red-500 font-mono bg-red-50 px-1.5 rounded">Margin ≥ 20mm</span>
                 </div>
                 <p className="text-xs text-gray-500 mb-3">红框为安全区，内容不可溢出。蓝条为12栏栅格示意。</p>
                 
                 {/* Visualizer */}
                 <div className="aspect-video bg-white border border-gray-200 relative overflow-hidden shadow-inner rounded group">
                    {/* Safe Zone */}
                    <div className="absolute top-4 bottom-4 left-4 right-4 border border-dashed border-red-400 bg-red-50/20 z-20 flex items-center justify-center">
                      <span className="text-[10px] text-red-400 font-mono opacity-50 group-hover:opacity-100 transition-opacity">Safe Zone</span>
                    </div>
                    {/* Grid */}
                    <div className="absolute inset-0 px-8 py-6 grid grid-cols-12 gap-1 opacity-20 z-10">
                       {Array.from({length: 12}).map((_, i) => (
                         <div key={i} className="h-full bg-blue-400 border-x border-blue-500"></div>
                       ))}
                    </div>
                    {/* Content Mockup */}
                    <div className="absolute inset-0 z-30 flex flex-col justify-center pl-8 pointer-events-none">
                       <div className="h-3 w-1/3 bg-slate-800 rounded mb-2"></div>
                       <div className="h-1.5 w-1/2 bg-slate-400 rounded"></div>
                    </div>
                 </div>
              </div>

              {/* 2. Typography */}
              <div className="mb-8">
                <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center">
                   <div className="w-5 h-5 bg-blue-100 text-blue-600 rounded flex items-center justify-center text-xs mr-2">2</div>
                   字体层级 (Hierarchy)
                </h4>
                <div className="space-y-4 border-l-2 border-gray-100 pl-4">
                   <div className="group hover:bg-gray-50 p-2 rounded transition-colors">
                      <div className="flex items-baseline justify-between">
                         <div className="text-2xl font-bold text-gray-900 leading-none">Level 1</div>
                         <div className="text-xs text-gray-400 font-mono">40pt - 60pt</div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Impact Title</p>
                   </div>
                   <div className="group hover:bg-gray-50 p-2 rounded transition-colors">
                      <div className="flex items-baseline justify-between">
                         <div className="text-lg font-bold text-gray-700 leading-none">Level 2</div>
                         <div className="text-xs text-gray-400 font-mono">24pt - 32pt</div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Subtitle / Section Guide</p>
                   </div>
                   <div className="group hover:bg-gray-50 p-2 rounded transition-colors">
                      <div className="flex items-baseline justify-between">
                         <div className="text-sm text-gray-600 leading-snug">Level 3: 正文内容区域。行距设定为 1.3-1.5 倍，确保投影仪环境下清晰可读。</div>
                         <div className="text-xs text-gray-400 font-mono ml-2 whitespace-nowrap">16pt+</div>
                      </div>
                   </div>
                </div>
              </div>

              {/* 3. Color Physics */}
              <div>
                 <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center">
                   <div className="w-5 h-5 bg-blue-100 text-blue-600 rounded flex items-center justify-center text-xs mr-2">3</div>
                   60-30-10 配色法则
                 </h4>
                 <div className="h-12 w-full rounded-lg overflow-hidden flex border border-gray-200 shadow-sm">
                    <div className="w-[60%] bg-white flex items-center justify-center text-[10px] text-gray-400 font-medium">
                       60% Background
                    </div>
                    <div className="w-[30%] bg-slate-800 flex items-center justify-center text-[10px] text-white/80 font-medium">
                       30% Content
                    </div>
                    <div className="w-[10%] bg-blue-600 flex items-center justify-center text-[10px] text-white font-bold">
                       10%
                    </div>
                 </div>
                 <div className="mt-2 bg-blue-50 border border-blue-100 p-2 rounded text-[10px] text-blue-700 leading-tight flex items-start">
                    <AlertTriangle size={12} className="mr-1 mt-0.5 flex-shrink-0"/>
                    注意：品牌主色仅占10%，用于强调关键数据 (Key Data)。切勿大面积铺满。
                 </div>
              </div>

              {/* Quick Action */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                 <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-5 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <h3 className="font-bold text-base mb-4 flex items-center">
                        <Send size={16} className="mr-2"/> 下一步行动
                      </h3>
                      <ul className="space-y-4 text-xs opacity-90 mb-6">
                        <li className="flex items-start">
                           <span className="mr-2 flex-shrink-0 mt-0.5">•</span> 
                           <strong>12月10日前：</strong>提交进度排期表
                        </li>
                        <li className="flex flex-col items-start">
                           <div className="flex items-start">
                              <span className="mr-2 flex-shrink-0 mt-0.5">•</span> 
                              <span><strong>PPT及其他物料动工前：</strong>提供3-5组情绪板和结构参考。</span>
                           </div>
                           <div className="mt-3 pl-4 space-y-3 text-[10px] leading-relaxed bg-blue-800/20 p-3 rounded border border-blue-400/30 w-full">
                               <div>
                                   <strong className="text-white block mb-1">A. 情绪板 (Moodboard) — 决定“感觉”</strong>
                                   <p className="opacity-90 mb-1">重点：配色、质感、光影、氛围。</p>
                                   <p className="opacity-70 italic">例：保时捷内饰(精致/机械)、晨光森林(生机/自然)。<br/>作用：确认底色(深/浅)与图片风格(写实/插画)。</p>
                               </div>
                               <div>
                                   <strong className="text-white block mb-1">B. 结构参考 (Structure) — 决定“形式”</strong>
                                   <p className="opacity-90 mb-1">重点：排版骨架、字体层级、图表、留白。</p>
                                   <p className="opacity-70 italic">例：Behance网页设计(栅格)、彭博社图表(可视化)。<br/>作用：确认排版规则与复杂图表画法。</p>
                               </div>
                           </div>
                        </li>
                      </ul>
                      <button 
                        onClick={() => alert("模拟操作：已向马磊发送钉钉/微信提醒。")}
                        className="w-full py-2 bg-white text-blue-700 font-bold text-xs rounded shadow-sm hover:bg-blue-50 transition-colors"
                      >
                        发送进度提醒
                      </button>
                    </div>
                    {/* Decor */}
                    <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;