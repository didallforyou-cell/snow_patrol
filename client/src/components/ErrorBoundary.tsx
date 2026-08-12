import { AlertTriangle, RotateCcw } from "lucide-react";
import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-page">
          <AlertTriangle size={42} aria-hidden="true" />
          <span className="utility-label">PAGE ERROR</span>
          <h1>Something interrupted this page.</h1>
          <p>
            Reload the page to try again. If the issue continues, contact Urban
            Snow Patrol.
          </p>
          <button
            className="button button-orange"
            onClick={() => window.location.reload()}
          >
            <RotateCcw size={16} aria-hidden="true" /> Reload page
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
