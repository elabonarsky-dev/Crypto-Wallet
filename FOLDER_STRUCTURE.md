# Folder Structure

```
dex-mvp/
│
├── package.json                      # Root workspace configuration
├── .gitignore                        # Git ignore rules
├── README.md                         # Main documentation
├── SECURITY.md                       # Security notes and best practices
└── FOLDER_STRUCTURE.md              # This file
│
├── apps/
│   ├── api/                          # Backend Express API
│   │   ├── package.json              # API dependencies
│   │   ├── tsconfig.json             # TypeScript config
│   │   ├── .env.example              # Environment variables template
│   │   └── src/
│   │       ├── index.ts              # API entry point
│   │       ├── routes/
│   │       │   ├── quote.ts          # GET /api/quote endpoint
│   │       │   └── token.ts          # GET /api/token/:address endpoint
│   │       ├── services/
│   │       │   ├── quoteService.ts   # Quote fetching logic
│   │       │   └── tokenService.ts   # Token metadata fetching
│   │       └── middleware/
│   │           └── errorHandler.ts   # Error handling middleware
│   │
│   └── web/                          # Frontend React App
│       ├── package.json              # Web dependencies
│       ├── tsconfig.json             # TypeScript config
│       ├── tsconfig.node.json        # Node TypeScript config
│       ├── vite.config.ts            # Vite bundler config
│       ├── tailwind.config.js        # TailwindCSS config
│       ├── postcss.config.js         # PostCSS config
│       ├── .env.example              # Environment variables template
│       ├── index.html                # HTML entry point
│       └── src/
│           ├── main.tsx              # React entry point
│           ├── App.tsx               # Main app component
│           ├── index.css             # Global styles
│           ├── config/
│           │   └── wagmi.ts          # Wagmi/RainbowKit configuration
│           ├── components/
│           │   ├── Header.tsx        # App header with wallet connect
│           │   ├── SwapInterface.tsx # Main swap UI container
│           │   ├── TokenInput.tsx    # Token input field component
│           │   ├── TokenSelector.tsx # Token selection modal
│           │   ├── SwapButton.tsx    # Approve/Swap button logic
│           │   ├── SwapSettings.tsx  # Slippage/deadline settings
│           │   ├── SwapDetails.tsx   # Quote details display
│           │   └── TransactionHistory.tsx # Transaction history modal
│           ├── hooks/
│           │   ├── useSwap.ts        # Main swap logic hook
│           │   ├── useQuote.ts       # Quote fetching hook
│           │   ├── useTokenBalance.ts # Token balance hook
│           │   ├── useAllowance.ts   # Token allowance hook
│           │   ├── useBalance.ts     # Native balance hook
│           │   └── useTokenMetadata.ts # Token metadata hook
│           └── utils/
│               └── storage.ts        # LocalStorage utilities
│
└── packages/
    └── shared/                       # Shared TypeScript package
        ├── package.json              # Shared dependencies
        ├── tsconfig.json             # TypeScript config
        └── src/
            ├── index.ts              # Package exports
            ├── types.ts              # TypeScript interfaces
            ├── schemas.ts            # Zod validation schemas
            ├── chains.ts             # Chain configurations
            ├── abis.ts               # Smart contract ABIs
            ├── tokens.ts             # Default token lists
            └── constants.ts          # App constants
```

## Package Descriptions

### Root (`/`)
- Monorepo workspace configuration
- Scripts to run dev/build for all apps
- Common dependencies (concurrently)

### `apps/api`
**Backend Express API**
- Provides swap quote endpoint
- Provides token metadata endpoint
- Caches responses to reduce RPC calls
- Rate limiting
- Input validation with Zod
- Read-only blockchain interactions via viem

### `apps/web`
**Frontend React Application**
- Wallet connection via RainbowKit
- Token selection and search
- Balance checking
- Quote fetching
- Approve & swap flow
- Transaction history
- Settings management
- Built with Vite + React + TypeScript + TailwindCSS

### `packages/shared`
**Shared Code Library**
- TypeScript types and interfaces
- Zod validation schemas
- Chain configurations (Ethereum, Base)
- ABIs (ERC20, Uniswap V2 Router)
- Default token lists per chain
- Constants (slippage presets, thresholds, etc.)
- Imported by both frontend and backend

## Key Files

### Configuration Files
- `package.json` - Dependency management and scripts
- `tsconfig.json` - TypeScript compiler options
- `vite.config.ts` - Vite bundler configuration
- `tailwind.config.js` - TailwindCSS styling config
- `.env` - Environment variables (gitignored)
- `.env.example` - Environment variables template

### Entry Points
- `apps/api/src/index.ts` - Backend server
- `apps/web/src/main.tsx` - Frontend React app
- `packages/shared/src/index.ts` - Shared package exports

### Core Components
- `SwapInterface.tsx` - Main swap UI
- `TokenSelector.tsx` - Token search and selection
- `useSwap.ts` - Swap logic and state management
- `quoteService.ts` - Backend quote fetching
- `tokenService.ts` - Backend token metadata

## Build Output

After running `npm run build`:
```
apps/api/dist/          # Compiled backend JavaScript
apps/web/dist/          # Bundled frontend assets
packages/shared/dist/   # Compiled shared library
```

## Environment Files

### `apps/api/.env`
```
PORT=3001
ETHEREUM_RPC_URL=https://eth.llamarpc.com
BASE_RPC_URL=https://mainnet.base.org
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=100
```

### `apps/web/.env`
```
VITE_API_URL=http://localhost:3001
VITE_WALLETCONNECT_PROJECT_ID=your_project_id
```

## Adding New Features

### Adding a New Chain
1. Add to `packages/shared/src/chains.ts`
2. Add tokens to `packages/shared/src/tokens.ts`
3. Update `apps/web/src/config/wagmi.ts`

### Adding a New Component
1. Create in `apps/web/src/components/`
2. Import and use in `SwapInterface.tsx`

### Adding a New API Endpoint
1. Create route in `apps/api/src/routes/`
2. Create service in `apps/api/src/services/`
3. Register in `apps/api/src/index.ts`

### Adding a New Hook
1. Create in `apps/web/src/hooks/`
2. Import and use in components

## Development Workflow

1. Make changes to code
2. TypeScript compiles on save (in watch mode)
3. Vite hot-reloads frontend changes
4. tsx restarts backend on changes
5. Test in browser
6. Build for production with `npm run build`

