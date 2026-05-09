import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Panel } from "../components/ui/Panel";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error?: Error;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {};

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ZAPVault runtime error", error, info);
  }

  render() {
    if (!this.state.error) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen bg-br-black p-6 text-br-white">
        <div className="mx-auto flex min-h-[80vh] max-w-3xl items-center">
          <Panel className="w-full p-6">
            <span className="grid h-12 w-12 place-items-center rounded-md border border-red-400/40 bg-red-400/10 text-red-200">
              <AlertTriangle size={24} />
            </span>
            <p className="mt-5 font-mono text-xs uppercase text-br-green">ZAPVault</p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-br-white">
              O app encontrou um erro ao abrir
            </h1>
            <p className="mt-3 text-sm leading-6 text-br-silver">
              A interface nao deveria ficar em branco. Recarregue a pagina e, se continuar, use a mensagem abaixo para
              corrigirmos o ponto exato.
            </p>
            <pre className="mt-5 max-h-56 overflow-auto rounded-md border border-white/10 bg-br-black/70 p-4 font-mono text-xs leading-5 text-red-100">
              {this.state.error.message}
            </pre>
            <Button className="mt-5" icon={<RefreshCw size={16} />} onClick={() => window.location.reload()} variant="primary">
              Recarregar
            </Button>
          </Panel>
        </div>
      </div>
    );
  }
}
