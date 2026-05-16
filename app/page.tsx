export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-4 py-16 space-y-20">

      {/* Hero */}
      <section className="text-center space-y-6">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest">
          POS Tip Optimization
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
          A/B Test Tip Prompts.<br />
          <span className="text-[#58a6ff]">Earn More Tips.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto">
          Connect your POS via webhook, run split tests on tip percentages and prompt designs, and get real-time recommendations that measurably increase tip revenue for your restaurant.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Optimizing — $17/mo
        </a>
        <p className="text-xs text-[#8b949e]">Cancel anytime. No contracts.</p>
      </section>

      {/* Feature highlights */}
      <section className="grid sm:grid-cols-3 gap-6 text-center">
        {[
          { icon: '⚡', title: 'Live A/B Tests', desc: 'Split traffic across tip prompt variants instantly via your POS API.' },
          { icon: '📊', title: 'Real-Time Analytics', desc: 'Track tip rates, average amounts, and conversion by variant.' },
          { icon: '🎯', title: 'Auto-Optimize', desc: 'Winning variants are promoted automatically to maximize revenue.' }
        ].map(f => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 space-y-2">
            <div className="text-3xl">{f.icon}</div>
            <h3 className="font-semibold text-white">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="flex justify-center">
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 w-full max-w-sm space-y-6 text-center">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold">Pro Plan</p>
            <p className="text-5xl font-extrabold text-white">$17<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
            <p className="text-sm text-[#8b949e]">Everything you need to maximize tips</p>
          </div>
          <ul className="text-sm text-left space-y-2 text-[#c9d1d9]">
            {[
              'Unlimited A/B test variants',
              'Webhook POS integration',
              'Real-time tip analytics dashboard',
              'Auto-promote winning prompts',
              'Multi-location support',
              'Email optimization reports'
            ].map(item => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
          <p className="text-xs text-[#8b949e]">Secure checkout via Lemon Squeezy</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="space-y-4 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        {[
          {
            q: 'Which POS systems are supported?',
            a: 'Any POS that supports outbound webhooks or REST API calls — including Square, Toast, Clover, and custom systems. Setup takes under 10 minutes.'
          },
          {
            q: 'How much can I expect tips to increase?',
            a: 'Restaurants typically see a 12–28% increase in average tip percentage within the first 30 days by optimizing prompt order, default selections, and suggested amounts.'
          },
          {
            q: 'Can I cancel anytime?',
            a: 'Yes. Cancel from your Lemon Squeezy customer portal at any time. No questions asked, no cancellation fees.'
          }
        ].map(({ q, a }) => (
          <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 space-y-1">
            <p className="font-semibold text-white">{q}</p>
            <p className="text-sm text-[#8b949e]">{a}</p>
          </div>
        ))}
      </section>

      <footer className="text-center text-xs text-[#8b949e] pt-4">
        &copy; {new Date().getFullYear()} TipOptimizer. Built for restaurants that take tips seriously.
      </footer>
    </main>
  )
}
