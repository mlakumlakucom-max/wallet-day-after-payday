# Your Wallet the Day After Payday: One Honest Line

[![make.fun](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/mlakumlakucom-max/wallet-day-after-payday/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/mlakumlakucom-max/wallet-day-after-payday/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

One honest line, in the wallet's own voice, about the day after payday — naming the exact rent, electric bill, and "small-treat" sushi that emptied it.

## Run

Requires Node.js 22 or newer (TypeScript type stripping).

```sh
node main.ts
cat out/entry.txt
```

The program validates that the entry is a single line of 1–200 characters, then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set, otherwise to `./out/entry.txt`.
