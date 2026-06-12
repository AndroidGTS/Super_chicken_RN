import React, { Component, ErrorInfo, ReactNode } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import RNRestart from 'react-native-restart';
import tailwind from '@tailwind';
import assets from '@assets';

/**
 * This is the fallback UI shown when an error occurs.
 */
const ErrorFallback = ({ error, onRestart }: any) => {
  const sendStackTrace = () => {
    console.log('Crash Report:', error);
  };

  return (
    <View style={[tailwind('flex flex-col justify-between h-full bg-white')]}>
      <Text>{String(error?.message || error)}</Text>
      <View style={[tailwind('flex flex-col items-center justify-center')]}>
        <Image
          resizeMode="contain"
          style={[tailwind('w-32 h-32')]}
          source={assets.sad_face}
        />
        <Text style={[tailwind('font-regular font-20 py-2')]}>
          Unexpected happened
        </Text>
        <Text
          style={[tailwind('font-regular text-xs text-center text-gray py-2')]}
        >
          There was an unhandled exception. Please contact developers for
          assistance.
        </Text>
      </View>
      <View
        style={[
          tailwind('flex flex-col justify-between items-center mx-6 py-10'),
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={onRestart}
          style={[tailwind('border border-blue-700 p-3 my-2 w-full')]}
        >
          <Text style={[tailwind('font-regular font-15 text-center')]}>
            Restart
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={sendStackTrace}
          style={[tailwind('bg-secondary p-3 my-2 w-full')]}
        >
          <Text
            style={[tailwind('font-regular font-15 text-center text-white')]}
          >
            Send Crash Report
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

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
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // You can also log the error to an error reporting service
    console.log('Error caught by boundary:', error, errorInfo);
  }

  onRestart = () => {
    this.setState({ hasError: false, error: null });
    RNRestart.Restart();
  };

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return <ErrorFallback error={this.state.error} onRestart={this.onRestart} />;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
