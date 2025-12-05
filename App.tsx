import React, { useState, useEffect, Component, ErrorInfo, ReactNode } from 'react';
import { X, RefreshCw, LayoutDashboard } from 'lucide-react';
import Dashboard from './components/Dashboard';

// Error Boundary Component
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean, error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-6 text-center bg-red-50">
          <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border border-red-100">
            <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <X size={32} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">System Error</h2>
            <div className="bg-gray-100 p-3 rounded text-xs text-left font-mono text-gray-600 mb-6 overflow-auto max-h-32">
              {this.state.error?.toString()}
            </div>
            <button
              onClick={() => window.location.reload()}
              className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold"
            >
              <RefreshCw size={18} className="mr-2" />
              Reload Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const App: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<{days: number, hours: number}>({ days: 0, hours: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const deadline = new Date("December 28, 2025 23:59:59").getTime();
      const now = new Date().getTime();
      const distance = deadline - now;
      
      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        setTimeLeft({ days, hours });
      }
    };
    
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-dvh bg-gray-50 font-sans text-gray-800">
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/30">
                G
              </div>
              <div>
                <h1 className="text-lg md:text-xl font-bold text-gray-900 leading-tight">革泰 (Getai) VI Console</h1>
                <p className="hidden md:block text-[10px] text-gray-500 uppercase tracking-wider font-medium">Project Phase: Execution (Deadline: Dec 28)</p>
              </div>
            </div>

            <div className="flex items-center gap-4 md:gap-6">
               <div className="text-right">
                 <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Time Remaining</div>
                 <div className="text-lg font-bold text-red-600 font-mono leading-none">
                   {timeLeft.days}d {timeLeft.hours}h
                 </div>
               </div>
               <div className="hidden md:block h-8 w-px bg-gray-200"></div>
               <div className="hidden md:block text-right">
                 <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Strategic Goal</div>
                 <div className="text-sm font-bold text-blue-900 leading-none">Global Tracking Leader</div>
               </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <ErrorBoundary>
           <Dashboard />
        </ErrorBoundary>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 border-t border-gray-800">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-xs font-medium tracking-wide">Getai Brand VI Project System | Powered by First Principles Design</p>
            <p className="mt-2 text-[10px] text-gray-600">
              Sources: “革泰”品牌战略策划清单20251205.doc / 革泰品牌VI_PPT设计验收清单_20251205.txt
            </p>
         </div>
      </footer>
    </div>
  );
};

export default App;