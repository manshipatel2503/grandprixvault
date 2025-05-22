import { Button } from './components/Button';
import './styles/tokens.css';

function App() {
  return (
    <div className="min-h-screen bg-interface-background text-interface-foreground p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold text-interface-foreground">F1 Design System</h1>

        <div className="space-y-4">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-interface-foreground">Button Variants</h2>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="accent">Accent Button</Button>
              <Button variant="destructive">Destructive Button</Button>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-interface-foreground">Button Sizes</h2>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Small Button</Button>
              <Button size="md">Medium Button</Button>
              <Button size="lg">Large Button</Button>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-interface-foreground">F1 Brand Colors</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 bg-f1-red text-white rounded-md">F1 Red</div>
              <div className="p-4 bg-f1-black text-white rounded-md">F1 Black</div>
              <div className="p-4 bg-f1-gray text-white rounded-md">F1 Gray</div>
              <div className="p-4 bg-f1-silver text-f1-black rounded-md">F1 Silver</div>
              <div className="p-4 bg-f1-carbon text-white rounded-md">F1 Carbon</div>
              <div className="p-4 bg-f1-yellow text-f1-black rounded-md">F1 Yellow</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
