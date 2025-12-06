import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import { WorkflowProvider } from './context';

function App() {
  return (
    <WorkflowProvider>
      <WorkflowCanvas />
    </WorkflowProvider>
  );
}

export default App;
