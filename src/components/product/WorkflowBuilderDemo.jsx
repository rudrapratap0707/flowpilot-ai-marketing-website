import React, { useState, useEffect } from 'react';
import { Play, RotateCw, Plus, CheckCircle, ArrowRight, Sparkles, MessageSquare, Database, FileText, Ticket } from 'lucide-react';
import Button from '../common/Button';

const TRIGGERS = [
  { id: 'hubspot', name: 'HubSpot Deal Created', icon: Sparkles, color: 'text-orange-500 bg-orange-50 border-orange-200' },
  { id: 'jira', name: 'Jira Issue Escalated', icon: Ticket, color: 'text-blue-500 bg-blue-50 border-blue-200' },
  { id: 'forms', name: 'Webflow Form Submitted', icon: FileText, color: 'text-purple-500 bg-purple-50 border-purple-200' }
];

const ACTIONS = [
  { id: 'slack', name: 'Send Slack Channel Alert', icon: MessageSquare, desc: 'Notifies #sales-alerts immediately', delay: 1000 },
  { id: 'notion', name: 'Create Database Item in Notion', icon: Database, desc: 'Logs details in Inbound Pipeline', delay: 1200 },
  { id: 'stripe', name: 'Create Customer in Stripe', icon: Sparkles, desc: 'Prepares billing profile', delay: 1500 }
];

export default function WorkflowBuilderDemo() {
  const [selectedTrigger, setSelectedTrigger] = useState(TRIGGERS[0]);
  const [selectedActions, setSelectedActions] = useState([ACTIONS[0], ACTIONS[1]]);
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(-1); // -1 = idle, 0 = trigger, 1+ = actions
  const [logs, setLogs] = useState([]);

  const addAction = (action) => {
    if (isRunning) return;
    if (selectedActions.some(a => a.id === action.id)) {
      setSelectedActions(selectedActions.filter(a => a.id !== action.id));
    } else {
      setSelectedActions([...selectedActions, action]);
    }
  };

  const runSimulation = async () => {
    if (isRunning || selectedActions.length === 0) return;
    setIsRunning(true);
    setActiveStep(0);
    setLogs([`[${new Date().toLocaleTimeString()}] 🚀 Initiating AI Workflow: "${selectedTrigger.name}"`]);

    // 1. Trigger Animation
    await new Promise(r => setTimeout(r, 1000));
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] 🟢 Trigger detected from Source: ${selectedTrigger.name}`]);
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] 🧠 FlowPilot AI: Resolving payload variables...`]);

    // 2. Actions Iteration
    for (let i = 0; i < selectedActions.length; i++) {
      setActiveStep(i + 1);
      const action = selectedActions[i];
      setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ⏳ Dispatching payload to integration: ${action.name}...`]);
      await new Promise(r => setTimeout(r, action.delay));
      setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ✅ Action success: "${action.name}" resolved (200 OK)`]);
    }

    // 3. Finalize
    setActiveStep(selectedActions.length + 1);
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] 🎉 Workflow Execution completed. Status: SUCCESS.`]);
    setIsRunning(false);
  };

  const resetSimulation = () => {
    setIsRunning(false);
    setActiveStep(-1);
    setLogs([]);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden text-left">
      {/* Dynamic glow effect */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* Editor controls: 7 columns */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-400" />
              Interactive Workflow Builder
            </h3>
            <p className="text-sm text-slate-400">
              Customize the triggers and actions below, then click run to preview the live operational pipeline.
            </p>
          </div>

          {/* Trigger Selection */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Step 1: Select Event Trigger</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {TRIGGERS.map((t) => {
                const isSelected = selectedTrigger.id === t.id;
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    disabled={isRunning}
                    onClick={() => setSelectedTrigger(t)}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'border-blue-500 bg-blue-500/10 text-white font-semibold'
                        : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span className="text-xs sm:text-sm">{t.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Steps Configuration */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Step 2: Connect Target Actions</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ACTIONS.map((a) => {
                const isSelected = selectedActions.some(item => item.id === a.id);
                const Icon = a.icon;
                return (
                  <button
                    key={a.id}
                    type="button"
                    disabled={isRunning}
                    onClick={() => addAction(a)}
                    className={`flex flex-col justify-between p-3.5 rounded-xl border text-left transition-all h-28 ${
                      isSelected
                        ? 'border-green-500 bg-green-500/10 text-white'
                        : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <Icon className="w-5 h-5 shrink-0" />
                      {isSelected ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <Plus className="w-4 h-4 text-slate-500" />
                      )}
                    </div>
                    <div>
                      <span className="text-xs sm:text-sm font-semibold block">{a.name}</span>
                      <span className="text-[10px] text-slate-500 block leading-tight mt-1">{a.desc}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Builder Flow visualization */}
          <div className="bg-slate-950/80 border border-slate-800/80 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-center gap-4 py-8">
            {/* Trigger bubble */}
            <div className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-semibold ${
              activeStep === 0 ? 'bg-blue-500/20 border-blue-500 text-white animate-pulse' : 'bg-slate-900 border-slate-800 text-slate-300'
            }`}>
              <selectedTrigger.icon className="w-4 h-4 text-blue-400" />
              {selectedTrigger.name}
            </div>

            <ArrowRight className="w-4 h-4 text-slate-600 rotate-90 sm:rotate-0" />

            {selectedActions.length === 0 ? (
              <div className="text-xs text-slate-500 italic">No actions selected</div>
            ) : (
              selectedActions.map((action, index) => {
                const stepIdx = index + 1;
                const isActive = activeStep === stepIdx;
                const isCompleted = activeStep > stepIdx;
                const ActionIcon = action.icon;
                return (
                  <React.Fragment key={action.id}>
                    <div className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-semibold transition-all ${
                      isActive 
                        ? 'bg-green-500/20 border-green-500 text-white animate-pulse' 
                        : isCompleted
                        ? 'bg-slate-900 border-green-900 text-green-400 shadow-sm shadow-green-500/5'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}>
                      <ActionIcon className={`w-4 h-4 ${isActive || isCompleted ? 'text-green-400' : 'text-slate-500'}`} />
                      {action.name.split(' ')[0]} {action.name.includes('Slack') ? 'Slack' : action.name.includes('Notion') ? 'Notion' : 'Stripe'}
                    </div>
                    {index < selectedActions.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-slate-600 rotate-90 sm:rotate-0" />
                    )}
                  </React.Fragment>
                );
              })
            )}
          </div>

          {/* Action row */}
          <div className="flex items-center gap-4">
            <Button
              onClick={runSimulation}
              disabled={isRunning || selectedActions.length === 0}
              variant="accent"
              className="flex items-center gap-2 font-bold min-w-[130px] rounded-xl py-3 px-6 shadow-lg shadow-green-500/10"
            >
              <Play className="w-4.5 h-4.5 fill-current" />
              Run Flow
            </Button>
            <Button
              onClick={resetSimulation}
              disabled={isRunning}
              variant="outline"
              className="text-slate-300 border-slate-700 hover:bg-slate-800 rounded-xl"
            >
              <RotateCw className="w-4.5 h-4.5" />
            </Button>
          </div>
        </div>

        {/* Live Terminal / Log output: 5 columns */}
        <div className="lg:col-span-5 flex flex-col h-full min-h-[300px] lg:min-h-0 bg-slate-950 border border-slate-850 rounded-2xl overflow-hidden font-mono text-xs">
          <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="text-[10px] text-slate-500 font-bold tracking-wider">LIVE EXECUTION CONSOLE</span>
          </div>

          <div className="flex-1 p-5 space-y-3 overflow-y-auto min-h-[220px] max-h-[360px] text-left text-slate-300">
            {logs.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-500 italic select-none">
                Waiting for workflow trigger execution...
              </div>
            ) : (
              logs.map((log, idx) => {
                const isErr = log.includes('❌');
                const isOk = log.includes('✅') || log.includes('🎉') || log.includes('🟢');
                const isInfo = log.includes('⏳') || log.includes('🧠');
                
                let textColor = 'text-slate-400';
                if (isErr) textColor = 'text-red-400';
                else if (isOk) textColor = 'text-emerald-400';
                else if (isInfo) textColor = 'text-blue-400';

                return (
                  <div key={idx} className={`${textColor} leading-relaxed break-words`}>
                    {log}
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
