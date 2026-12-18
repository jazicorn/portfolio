import { Component, type ReactNode } from 'react';

export interface StageErrorBoundaryProps {
  readonly children: ReactNode;
  readonly fallback: ReactNode;
  readonly onError?: () => void;
}

interface StageErrorBoundaryState {
  readonly hasError: boolean;
}

/**
 * Isolates lazy-chunk and WebGL runtime failures so interactive stages degrade to static fallbacks.
 */
export class StageErrorBoundary extends Component<
  StageErrorBoundaryProps,
  StageErrorBoundaryState
> {
  override state: StageErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): StageErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error): void {
    console.error('Interactive stage failed; rendering static fallback.', error);
    this.props.onError?.();
  }

  override render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}
