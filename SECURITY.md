# Security Notes

## Architecture Security

### Non-Custodial Design
This DEX is **completely non-custodial**:
- Backend never handles private keys
- Backend never signs transactions
- Backend never has custody of user funds
- All transaction signing happens client-side in user's wallet

### Backend Role
The backend is **read-only**:
- Fetches swap quotes from Uniswap Router
- Fetches token metadata from blockchain
- Caches results to reduce RPC calls
- NO write operations to blockchain
- NO access to user wallets

## Security Measures Implemented

### Input Validation
- All API inputs validated with Zod schemas
- Address format validation (0x + 40 hex chars)
- Amount validation (positive integers only)
- Chain ID validation (supported chains only)

### Rate Limiting
- API endpoints rate-limited (default: 100 requests/minute)
- Prevents abuse and DoS attacks
- Configurable in `.env`

### Token Safety
- **Token Denylist**: Known scam tokens blocked
- **Custom Import Warning**: Users warned when importing unknown tokens
- **Duplicate Prevention**: Cannot swap same token
- **Address Verification**: Custom tokens validated via RPC

### Transaction Safety
- **Balance Checks**: Validates sufficient balance before swap
- **Gas Checks**: Ensures minimum ETH balance (0.005 ETH)
- **Allowance Checks**: Verifies token approval before swap
- **Slippage Protection**: User-configurable slippage tolerance
- **Deadline Protection**: Transaction deadline prevents long-pending trades
- **Price Impact Warning**: Warns if price impact >5%

### Smart Contract Interactions
- Uses official Uniswap V2 Router contracts
- Well-audited and battle-tested contracts
- Minimal ABI exposure (only required functions)
- No custom smart contracts deployed

## User Responsibilities

### Critical Actions Users Must Take

1. **Verify Token Addresses**
   - Always verify token contract address on Etherscan/Basescan
   - Cross-reference with official token lists (CoinGecko, CoinMarketCap)
   - Be cautious of tokens with similar names

2. **Check Liquidity**
   - Low liquidity = high slippage
   - Check pair reserves on Uniswap UI or Dexscreener
   - Start with small amounts for unknown pairs

3. **Understand Slippage**
   - Higher slippage = more risk
   - Volatile tokens may require higher slippage
   - But high slippage enables frontrunning/sandwich attacks

4. **Review Transactions**
   - Check all details in wallet popup
   - Verify token addresses, amounts, and recipient
   - Cancel if anything looks suspicious

5. **Secure Your Wallet**
   - Never share private keys or seed phrases
   - Use hardware wallet for large amounts
   - Keep wallet software updated

## Known Risks and Limitations

### Smart Contract Risks
- **Uniswap V2 Risks**: While audited, no contract is 100% safe
- **Token Contract Risks**: Malicious tokens could have backdoors
- **Approval Risks**: Unlimited approvals pose risk if router compromised

### Market Risks
- **Price Impact**: Large trades can significantly move price
- **Impermanent Loss**: Not applicable (no liquidity provision)
- **Volatility**: Crypto assets are highly volatile
- **Slippage**: Actual amount received may differ from quote

### Technical Risks
- **RPC Failures**: Public RPCs may be unreliable or rate-limited
- **Network Congestion**: High gas during network congestion
- **Frontend Bugs**: Potential bugs in UI logic
- **Browser Security**: Malicious browser extensions

### Operational Risks
- **No Support**: This is a MVP, not a commercial product
- **No Insurance**: No insurance fund for lost funds
- **No Guarantees**: Software provided "as-is"

## Best Practices

### For Users
- Start with small test transactions
- Double-check token addresses
- Use reasonable slippage settings (0.5-1%)
- Keep ETH for gas in wallet
- Monitor transaction status
- Save transaction hashes

### For Developers
- Keep dependencies updated
- Use environment variables for secrets
- Never commit `.env` files
- Validate all user inputs
- Use TypeScript for type safety
- Test with testnet before mainnet

## Incident Response

### If You Suspect a Security Issue
1. **Stop using the app immediately**
2. **Document the issue** (screenshots, transaction hashes)
3. **Report to developers** (if this were production)
4. **Warn other users** if it's a critical vulnerability

### If Transaction Fails
1. Check transaction on block explorer
2. Verify you had sufficient gas
3. Check if approval was needed
4. Verify token pair has liquidity
5. Try with lower amount or higher slippage

### If Tokens Are Missing
1. Check if transaction actually succeeded on explorer
2. Verify you're on correct network
3. Check if token address needs to be imported in wallet
4. Review transaction history in app

## Audit Status

⚠️ **This is an educational MVP and has NOT been professionally audited.**

For production use:
- Get professional smart contract audit
- Perform penetration testing
- Conduct security review of all code
- Implement bug bounty program
- Get liability insurance

## Disclaimer

**USE AT YOUR OWN RISK**

This software is provided "as is" without warranties of any kind. The developers are not responsible for any losses incurred through use of this application. Users are solely responsible for:
- Verifying token addresses
- Understanding swap mechanics
- Managing their own wallet security
- Assessing risks before trading

Cryptocurrency trading involves substantial risk of loss. Only trade with funds you can afford to lose.

## References

- [Uniswap V2 Documentation](https://docs.uniswap.org/contracts/v2/overview)
- [Ethereum Security Best Practices](https://consensys.github.io/smart-contract-best-practices/)
- [Web3 Security Guide](https://www.immunebytes.com/blog/web3-security-guide/)
- [Common DeFi Attacks](https://ethereum.org/en/developers/docs/security/)

