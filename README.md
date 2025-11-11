# Smart Contract Endpoint

A new endpoint has been added to the backend API:

**GET /api/v1/smartcontract**

- Returns the `name` and `symbol` of an ERC20 contract such as USDT (Ethereum mainnet).
- Default contract address: `0xdAC17F958D2ee523a2206206994597C13D831ec7` (USDT)
- To query a different contract address: `/api/v1/smartcontract?address=0x...`
- Example response:

```
{
   "success": true,
   "rpc": "https://eth.llamarpc.com",
   "address": "0xdAC17F958D2ee523a2206206994597C13D831ec7",
   "name": "Tether USD",
   "symbol": "USDT"
}
```

## Environment Variable

To change the Ethereum RPC endpoint, add the following to your `.env` file:

```
ETH_RPC=https://eth.llamarpc.com
```

By default, the public LlamaRPC endpoint is used.
# Real Estate Rental Platform (crypto payment system)

Rental Platform aims to revolutionize the rental property market by integrating cryptocurrency payments into a secure, scalable platform that simplifies transactions for property owners and tenants.

![alt text](public/real-estate.png)

### Support a multi-currency crypto payment system.

A secure crypto payment system that allows users to pay rent or make deposits using cryptocurrencies.

![alt text](public/marketplace.png)

### 🔥 Web3 is not a temporary trend - it is the future of the Internet!

#### 🚀 Are you ready to enter the Web3 Era? Let's explore a decentralized world today!


### Install dependencies

```
   npm install
```

### Run on localhost

```
   npm start
```
