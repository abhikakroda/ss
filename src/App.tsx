import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { UnifiedTimeline } from './components/UnifiedTimeline';
import { AgentWorkspace } from './components/AgentWorkspace';
import { RoutingSimulator } from './components/RoutingSimulator';
import { RoiCalculator } from './components/RoiCalculator';
import { DocumentViewer } from './components/DocumentViewer';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('timeline');

  return (
    <div className="app-container">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {activeTab === 'timeline' && <UnifiedTimeline />}
        {activeTab === 'workspace' && <AgentWorkspace />}
        {activeTab === 'simulator' && <RoutingSimulator />}
        {activeTab === 'calculator' && <RoiCalculator />}
        {activeTab === 'docs' && <DocumentViewer />}
      </main>
    </div>
  );
}

export default App;
