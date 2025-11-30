# How to Fund Your Account

1. Go to the Aptos faucet: https://aptos.dev/en/network/faucet
2. Enter this address:
   ```
   0x01387617d55197d9843ee0aa803c22314811fa6635daefb33561e5970b11a629
   ```
3. Click "Fund Account" to receive testnet APT

After funding your account, run this command to verify:
```bash
cd c:\Users\Nevis\hacks\hacker\spearhead\client
npm run check-balance
```

You should see a positive balance after funding.

Then deploy the contracts:
```bash
cd c:\Users\Nevis\hacks\hacker\spearhead\move-contracts
aptos move publish --named-addresses spearhead=0x01387617d55197d9843ee0aa803c22314811fa6635daefb33561e5970b11a629
```