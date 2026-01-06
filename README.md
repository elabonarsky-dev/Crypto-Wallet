# DEX MVP - Decentralized Exchange

A non-custodial DEX interface replicating core Uniswap features using React + Node.js + TypeScript.

## Features

- **Wallet Connection**: Connect MetaMask or other wallets via RainbowKit
- **Multi-Chain Support**: Ethereum Mainnet and Base
- **Token Selection**: Search and select from default tokens or import custom tokens
- **Real-time Quotes**: Get swap quotes from Uniswap V2 Router
- **Approve & Swap**: Complete approval and swap flow with transaction monitoring
- **Slippage Control**: Customizable slippage tolerance (0.1% - 50%)
- **Transaction History**: Local storage of recent swaps with block explorer links
- **Safety Checks**: Token validation, balance checks, high price impact warnings

## Project Structure

```
dex-mvp/
├── apps/
│   ├── api/          # Backend Express API
│   └── web/          # Frontend React App
├── packages/
│   └── shared/       # Shared types, ABIs, schemas
├── package.json      # Root workspace config
└── README.md
```

## Tech Stack

### Frontend
- React 18 + TypeScript + Vite
- wagmi + viem for Web3 interactions
- RainbowKit for wallet connection
- TailwindCSS for styling
- TanStack Query for state management

### Backend
- Node.js + TypeScript + Express
- viem for RPC calls
- Zod for validation
- NodeCache for caching
- Rate limiting

### Shared
- TypeScript types and interfaces
- Zod validation schemas
- Chain configurations
- ABIs (ERC20, Uniswap V2 Router)
- Token lists

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- MetaMask or compatible Web3 wallet

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dex-mvp
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:

**Backend (.env in apps/api/):**
```bash
cp apps/api/.env.example apps/api/.env
```

Edit `apps/api/.env`:
```
PORT=3001
ETHEREUM_RPC_URL=https://eth.llamarpc.com
BASE_RPC_URL=https://mainnet.base.org
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=100
```

**Frontend (.env in apps/web/):**
```bash
cp apps/web/.env.example apps/web/.env
```

Edit `apps/web/.env`:
```
VITE_API_URL=http://localhost:3001
VITE_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
```

> Get a free WalletConnect Project ID at https://cloud.walletconnect.com/

4. Build shared package:
```bash
cd packages/shared
npm run build
cd ../..
```

### Running in Development

Start both frontend and backend:
```bash
npm run dev
```

Or run separately:
```bash
# Terminal 1 - Backend
npm run dev:api

# Terminal 2 - Frontend
npm run dev:web
```

Frontend: http://localhost:3000
Backend: http://localhost:3001

### Building for Production

```bash
npm run build
```

To build individually:
```bash
npm run build:api
npm run build:web
```

## Usage

1. **Connect Wallet**: Click "Connect Wallet" button in header
2. **Select Network**: Ensure you're on Ethereum or Base (switch if needed)
3. **Select Tokens**: Click token selector to choose input/output tokens
4. **Enter Amount**: Type amount to swap
5. **Review Quote**: View expected output, price impact, and route
6. **Adjust Settings**: Click settings icon for slippage/deadline
7. **Approve**: If needed, approve token spending
8. **Swap**: Execute the swap transaction
9. **Track**: View transaction in history panel

## API Endpoints

### GET /api/quote
Get swap quote from Uniswap V2 Router

**Query Parameters:**
- `chainId` (number): Chain ID (1 or 8453)
- `tokenIn` (address): Input token address
- `tokenOut` (address): Output token address
- `amountIn` (string): Amount in wei

**Response:**
```json
{
  "success": true,
  "data": {
    "amountOut": "1234567890",
    "path": ["0x...", "0x..."],
    "priceImpact": 0.5,
    "minReceived": "1234567890",
    "blockNumber": 12345678
  }
}
```

### GET /api/token/:address
Get token metadata

**Query Parameters:**
- `chainId` (number): Chain ID

**Response:**
```json
{
  "success": true,
  "data": {
    "address": "0x...",
    "symbol": "USDC",
    "name": "USD Coin",
    "decimals": 6,
    "chainId": 1
  }
}
```

## Security Notes

### Backend Security
- **No Private Keys**: Backend NEVER handles or stores private keys
- **Read-Only Operations**: Backend only performs read calls to blockchain
- **Rate Limiting**: API endpoints are rate-limited to prevent abuse
- **Input Validation**: All inputs validated with Zod schemas
- **Caching**: Quotes cached for 10s to reduce RPC load

### Frontend Security
- **Non-Custodial**: Users maintain full control of their assets
- **Client-Side Signing**: All transactions signed in user's wallet
- **Token Validation**: Custom tokens require address verification
- **Safety Checks**:
  - Duplicate token prevention
  - Balance validation
  - Gas balance checks
  - High price impact warnings (>5%)
  - Token denylist for known scams
  - Slippage protection

### User Responsibilities
- **Verify Token Addresses**: Always verify token contract addresses before importing
- **Check Liquidity**: Low liquidity pairs may have high slippage
- **Gas Fees**: Ensure sufficient native token balance for gas
- **Slippage Settings**: High slippage increases risk of unfavorable trades
- **Transaction Review**: Review all transaction details before signing

### Known Limitations
- **V2 Only**: Uses Uniswap V2 protocol (no concentrated liquidity)
- **Direct Pairs**: Only direct token pairs supported (no multi-hop routing)
- **Price Impact**: Simplified calculation (doesn't account for reserves)
- **Frontend RPC**: Some operations use public RPCs (may be rate limited)

## Development Notes

### Adding New Chains
1. Add chain config to `packages/shared/src/chains.ts`
2. Add default tokens to `packages/shared/src/tokens.ts`
3. Update wagmi config in `apps/web/src/config/wagmi.ts`
4. Ensure Uniswap V2 compatible router exists on chain

### Custom Token Import
Users can import any ERC20 token by address. A warning is displayed since anyone can create a token with any name.

### Transaction History
Stored in browser localStorage (last 50 transactions). Not synced across devices.

## Troubleshooting

**"Unsupported chain" error**
- Switch to Ethereum Mainnet or Base in your wallet

**"Failed to get quote" error**
- Check if liquidity pair exists
- Verify token addresses are correct
- Ensure RPC endpoint is responsive

**"Insufficient balance for gas" error**
- Add more ETH to your wallet

**Approval not working**
- Wait for approval transaction to confirm
- Check transaction on block explorer

## License

MIT

## Disclaimer

This is an educational MVP. Use at your own risk. Always verify token addresses and transaction details before executing swaps.

