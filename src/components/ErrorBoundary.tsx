import { Component, type ErrorInfo, type ReactNode } from "react"
import { Button } from "@/components/ui/button"

// 🏷️ TS: The boundary wraps other components. "ReactNode" means
// "anything React can display" — elements, text, lists, etc.
interface ErrorBoundaryProps {
  children: ReactNode
}

// 🏷️ TS: The boundary's own memory: has something crashed or not?
interface ErrorBoundaryState {
  hasError: boolean
}

// 🏷️ TS: Class components get their types in angle brackets:
// Component<what props look like, what state looks like>
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  // 🏷️ TS: This one line replaces the old constructor(props) { ... } block.
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  // 🏷️ TS: "Error" and "ErrorInfo" are ready-made types from JavaScript and React.
  componentDidCatch(error: Error, info: ErrorInfo) {
    // In a real app this would report to a logging service.
    console.error("Scripture Frames crashed:", error, info)
  }

  handleReset = () => {
    this.setState({ hasError: false })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="mx-auto my-16 max-w-md rounded-sm border border-brick/30 bg-card p-8 text-center"
        >
          <h2 className="font-display text-xl font-medium text-ink">
            Something went wrong
          </h2>
          <p className="mt-2 text-sm text-forest-light">
            The catalog hit an unexpected error while rendering. Try
            reloading this section.
          </p>
          <Button className="mt-5" onClick={this.handleReset}>
            Try again
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
