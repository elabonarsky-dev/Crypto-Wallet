import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { config } from './config/wagmi';
import { SwapInterface } from './components/SwapInterface';
import { Header } from './components/Header';
import { InteractiveBackground } from './components/InteractiveBackground';
import '@rainbow-me/rainbowkit/styles.css';

const queryClient = new QueryClient();

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          {/* Interactive background that follows cursor */}
          <InteractiveBackground />
          
          <div className="min-h-screen relative z-10">
            <Header />
            <main className="container mx-auto px-4 py-8">
              <SwapInterface />
            </main>
          </div>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;

