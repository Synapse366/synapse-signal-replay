# Synapse · Signal Replay

Backtest a moving average rule against holding the same asset.

## Run locally

Download and extract the repository, then open **index.html** in a modern browser. No installation, account, wallet or API key. The initial result uses fictional data.

**Input** — Window, fee %, then chronological closing prices

~~~
3,0.3,10,9,10,12,11,8,7,9,12,13,11
~~~

Replace the example with your own values. Processing stays in your browser. Refreshing clears edits.

## Interpreting results

Prior close above its trailing mean triggers entry at the next close. Otherwise exit. Both paths pay fees and liquidate at the last close. No slippage or taxes. This tool cannot place orders. Examples are simulations, not investment advice.

## Optional partner link

[Explore GMGN](https://gmgn.ai/?ref=7Ps1PEV1) · [Pump.fun · VibeApeOrgan](https://pump.fun/u/VibeApeOrgan)

@Synapse366 may earn a share of trading fees from eligible referrals. Both links are optional. No account or wallet is needed to use this tool.

## Development

Run **node test.cjs** with Node 20 or newer. Calculations live in engine.js. The interface uses only standard browser APIs.
