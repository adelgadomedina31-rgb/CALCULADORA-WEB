"use client";

import { Component, type ReactNode } from "react";
import { TriangleAlert } from "lucide-react";

/** Si algo falla al mostrar el resultado, enseña un mensaje amable sin romper la página. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false };

  static getDerivedStateFromError() {
    return { error: true };
  }

  render() {
    if (this.state.error) {
      return (
        <div role="alert" className="flex flex-col items-center gap-2 p-8 text-center">
          <TriangleAlert className="size-8 text-amber-500" aria-hidden="true" />
          <p className="font-semibold">No pudimos mostrar el resultado</p>
          <p className="text-sm text-muted-foreground">Revisa tus datos e inténtalo otra vez.</p>
          <button
            type="button"
            onClick={() => this.setState({ error: false })}
            className="mt-2 cursor-pointer text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Reintentar
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
