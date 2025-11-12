// components/ui/ErrorBoundary.tsx
import React from "react";
import ErrorMessage from "./ErrorMessage";

type FallbackProps = { error: Error; reset: () => void };

type Props = {
  children: React.ReactNode;
  /** Egendefinert fallback */
  fallback?: (p: FallbackProps) => React.ReactNode;
};

type State = { error: Error | null };

export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  reset = () => this.setState({ error: null });

  render() {
    if (this.state.error) {
      if (this.props.fallback) {
        return this.props.fallback({ error: this.state.error, reset: this.reset });
      }
      return (
        <ErrorMessage
          error={this.state.error}
          onRetry={this.reset}
        />
      );
    }
    return this.props.children;
  }
}
