import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8 my-8">
          <h3 className="text-xl font-bold text-red-700 mb-2">
            ⚠️ {this.props.componentName || 'Component'} Error
          </h3>
          <p className="text-red-600 mb-4">
            {this.state.error?.message || 'Something went wrong'}
          </p>
          <details className="text-sm text-gray-600">
            <summary className="cursor-pointer font-semibold">Technical Details</summary>
            <pre className="mt-2 p-4 bg-gray-100 rounded overflow-auto">
              {this.state.error?.stack}
            </pre>
          </details>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;


