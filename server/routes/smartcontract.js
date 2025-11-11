
const express = require('express');
const { JsonRpcProvider, Contract } = require('ethers');

const router = express.Router();

// Use environment RPC if provided, otherwise fallback to a public RPC.
const RPC_URL = process.env.ETH_RPC || 'https://eth.llamarpc.com';
const provider = new JsonRpcProvider(RPC_URL);

// Minimal ERC-20 ABI for name() and symbol()
const ERC20_ABI = [
  'function name() view returns (string)',
  'function symbol() view returns (string)'
];

// GET /smartcontract - returns name and symbol of a known ERC20 contract
router.get('/smartcontract', async (req, res) => {
  try {
    // Allow contract address override via query, default to USDT
    const contractAddress = req.query.address || '0xdAC17F958D2ee523a2206206994597C13D831ec7';
    const contract = new Contract(contractAddress, ERC20_ABI, provider);

    // Read name and symbol in parallel
    const [name, symbol] = await Promise.all([contract.name(), contract.symbol()]);

    // Added logs
    console.log(`[smartcontract] Fetched contract info for ${contractAddress} -> name: ${name}, symbol: ${symbol}`);

    return res.json({
      success: true,
      rpc: RPC_URL,
      address: contractAddress,
      name,
      symbol
    });
  } catch (err) {
    console.error('SmartContract route error:', err);
    return res.status(500).json({ success: false, error: err.message || 'Failed to fetch smart contract data' });
  }
});

module.exports = router;
