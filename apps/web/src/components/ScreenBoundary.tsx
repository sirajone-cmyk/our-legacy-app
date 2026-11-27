import { Component, type ReactNode } from "react";

export function ScreenLoading() {
  return <main className="screen-loading" role="status"><p>Opening this screen…</p></main>;
}

/** A failed screen download has an explicit recovery action, rather than a blank page. */
export class ScreenBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return <main className="screen-loading" role="alert">
      <h1>This screen could not open</h1><p>Please check your connection and reload to try again.</p>
      <button type="button" onClick={() => window.location.reload()}>Reload this screen</button>
    </main>;
    return this.props.children;
  }
}
