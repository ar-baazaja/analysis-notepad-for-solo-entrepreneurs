import { motion } from 'framer-motion';

const tickerItems = [
  { symbol: 'BTC/USD', price: '$64,231.02', change: '+2.4%', up: true },
  { symbol: 'SOL/USD', price: '$142.15', change: '+5.8%', up: true },
  { symbol: 'ETH/USD', price: '$3,421.12', change: '-0.4%', up: false },
  { symbol: 'LIVE_SENTIMENT', price: 'BULLISH', change: '75%', up: true, isBar: true },
  { symbol: 'ARB/USD', price: '$1.24', change: '+3.1%', up: true },
  { symbol: 'MATIC/USD', price: '$0.87', change: '-1.2%', up: false },
  { symbol: 'BNB/USD', price: '$412.88', change: '+0.9%', up: true },
  { symbol: 'AVAX/USD', price: '$38.90', change: '+4.2%', up: true },
];

function TickerItem({ item }) {
  return (
    <div className="flex items-center gap-4 shrink-0">
      <span className="font-mono text-sm text-[#ff6b00] font-bold">{item.symbol}</span>
      <span className="font-mono text-sm text-[#131313]">{item.price}</span>
      {item.isBar ? (
        <div className="flex items-center gap-2">
          <div className="w-16 h-1.5 bg-black/10 rounded-full overflow-hidden">
            <div className="h-full bg-[#ff6b00] w-[75%] rounded-full" />
          </div>
        </div>
      ) : (
        <span className={`font-mono text-xs font-bold ${item.up ? 'text-emerald-500' : 'text-red-500'}`}>
          {item.change}
        </span>
      )}
      <span className="w-px h-4 bg-black/8 mx-2" />
    </div>
  );
}

export default function Ticker() {
  return (
    <motion.div
      className="border-y border-black/5 overflow-hidden whitespace-nowrap py-4 bg-white relative"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, white, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, white, transparent)' }} />

      <div className="ticker-track">
        {/* Duplicate for seamless loop */}
        {[...tickerItems, ...tickerItems].map((item, i) => (
          <TickerItem key={i} item={item} />
        ))}
      </div>
    </motion.div>
  );
}
