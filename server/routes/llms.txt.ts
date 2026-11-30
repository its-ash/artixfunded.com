import { models, sizes, fmtMoney } from '../../app/data/challenges'
import { faqs } from '../../app/data/faq'

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const url = `${siteUrl}/`
  const updated = new Date().toISOString().slice(0, 10)

  const challengeLines = models.flatMap((m) => {
    const priceList = sizes.map((s) => `${fmtMoney(s)}: $${m.prices[s]}`).join(' | ')
    const ruleSummary = m.rules.map((r) => `  - ${r.label}: ${r.values.join(' / ')}`).join('\n')
    return [
      `### ${m.name}`,
      `${m.tagline}`,
      `- Phases: ${m.phases.join(' → ')}`,
      `- Account Sizes & One-Time Fees (USD): ${priceList}`,
      `- Rules (${m.phases.join(' / ')}):`,
      ruleSummary,
      ''
    ]
  })

  const faqLines = faqs.flatMap((f) => [`### ${f.q}`, f.a, ''])

  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return [
    '# Artix Prop (Artix Funded)',
    '',
    '> Artix Prop is the proprietary trading program of Artix Capital Ltd. Traders complete a 2-Step or 1-Step simulated evaluation—or select Instant Funding—for accounts from $5K to $200K, keep up to 90% of profits, receive payouts within 24 hours every 14 days, and can scale up to $2M.',
    '',
    `Last updated: ${updated}`,
    `Canonical URL: ${url}`,
    '',
    '## Key Facts',
    '- Operator: Artix Capital Ltd (International Business Company, Reg. No. 2023-00122, Saint Lucia)',
    '- Account Sizes: $5K, $10K, $25K, $50K, $100K, $200K (scalable up to $2M at +25% capital every 3 profitable months)',
    '- Profit Split: Up to 90% (80% starting split, 90% after third payout; up to 80% on Instant Funding)',
    '- Payouts: Every 14 days, processed within 24 hours via bank transfer, card, Neteller, Skrill, or USDT; evaluation fee refunded with first payout',
    '- Platforms: nTrader (desktop, web, mobile) and MetaTrader 5 (MT5)',
    '- Markets: 150+ instruments across forex, metals, energy, indices, stocks, and crypto (raw spreads from 0.0 pips)',
    '- Trading Rules: Unlimited evaluation time; news trading, weekend holding, Expert Advisors (EAs), and copy trading of own accounts allowed',
    '- Support: 24/5 human support via support@artixcapital.com and +44 7822 018441',
    '- Restricted Jurisdictions: United States, Cuba, Iraq, Myanmar, North Korea, Sudan, United Arab Emirates, and India',
    '- Disclosure: All Artix Prop evaluation and funded accounts are simulated accounts. Artix Capital Ltd operates as an offshore IBC and is not licensed or regulated as a financial services provider in Saint Lucia.',
    '',
    '## Funded Account Models',
    '',
    ...challengeLines,
    '## How It Works',
    '1. Choose your challenge: Pick 2-Step Evaluation, 1-Step Evaluation, or Instant Funding ($5K–$200K).',
    '2. Hit the target, respect the rules: Trade 150+ instruments with no time limit while staying within daily and overall drawdown limits.',
    '3. Get your funded account: Complete KYC and receive your funded credentials on nTrader or MetaTrader 5.',
    '4. Withdraw up to 90%: Request payouts every 14 days (processed in 24h) and scale up to $2M.',
    '',
    '## Frequently Asked Questions',
    '',
    ...faqLines,
    '## Primary Sections',
    `- [Homepage](${url}): Overview of Artix Prop funded trading accounts`,
    `- [Funded Challenges](${url}#challenges): Interactive configurator for 2-Step, 1-Step, and Instant Funding models`,
    `- [How It Works](${url}#how): Four-step funded trader path`,
    `- [Payouts & Scaling](${url}#payouts): 24h payout process, 90% profit split, $2M scaling plan, and platforms`,
    `- [Trading Rules & FAQ](${url}#faq): Answers on evaluation rules, platforms, payouts, and eligibility`,
    '',
    '## Artix Group & Legal',
    '- [Artix Capital](https://artixcapital.com/): Parent multi-asset brokerage group',
    '- [Artix Global](https://artixglobal.com/): Global trading markets and liquidity',
    '- [Risk Disclosure](https://artixcapital.com/files/Risk-Disclosure-Policy.pdf): Full risk disclosure policy',
    '- [Privacy Policy](https://artixcapital.com/files/Privacy-Policy.pdf): Privacy policy',
    ''
  ].join('\n')
})
