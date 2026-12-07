# Option limit calculator

<img src="icon-180.png" width="72" align="right" alt="Limit Calc icon">

A small calculator for options traders. Type the price you paid for an option and it tells you the
**sell limit price** to place for a set profit target. It works on a phone, installs as a
home-screen app, and runs **completely offline**: no account, no ticker, no market data.

**Open it:** https://tiagonlopes.github.io/trading_calculator/

## What it does

- Shows the limit for **+10%** and **+35%** profit as soon as you type the buy price.
- **Custom %** adds a third limit for any target you type (e.g. 20%, 12.5%).
- Adds a small **fee cushion** to every limit, so commissions don't eat the target. The default is
  $0.02 per share ($2 per contract), and you can change it on the page.
- Always rounds **up** to the next cent, so the limit never lands below your target.

## The formula

```
limit = buy × (1 + profit %) + fee cushion      → rounded UP to the next $0.01
```

| Bought at | Target | Limit |
|-----------|--------|-------|
| $1.37     | +10%   | **$1.53** |
| $1.37     | +35%   | **$1.87** |
| $1.37     | +20%   | **$1.67** |
| $0.05     | +10%   | **$0.08** |
| $2.00     | +12.5% | **$2.27** |

*(all with the default $0.02 cushion)*

The maths is done in whole cents, so the usual floating-point slips can't happen (for example
$1.00 × 1.10 always gives $1.10, never $1.11).

## Install it on an iPhone

1. Open the link above in **Safari**.
2. Tap **Share** (square with an up arrow; on newer iOS tap **⋯** first).
3. Tap **Add to Home Screen**, keep **Open as Web App** on, then tap **Add**.

The **Limit Calc** icon now opens full-screen. After the first visit it works without internet,
including in Airplane mode.

On **Android**, open the link in Chrome, tap **⋮ › Add to Home screen**.

## Updates

When the files in this repository change, the app picks up the new version the next time it's
opened with internet, and shows it the time after that. Nothing to reinstall.

## Files

| File | Purpose |
|------|---------|
| `index.html` | The whole calculator: page, styling and formula, in one file |
| `manifest.webmanifest` | App name and icons for the home screen |
| `sw.js` | Offline helper: keeps a copy of the app on the phone |
| `icon-*.png` | App icons |

## Note

This is a convenience tool for working out a price, not trading advice. Check the price in your
broker before you place the order. Some brokers only accept certain price steps (e.g. $0.05) and
may round it.
