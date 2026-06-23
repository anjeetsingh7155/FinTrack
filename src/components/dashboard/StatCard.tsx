import React, { memo } from 'react';
import { TrendingUp, TrendingDown, Wallet, Briefcase, ShoppingCart, Sparkles } from 'lucide-react';
import type { StatCard as StatCardType } from '../../types/finance';

const iconMap: Record<string, React.ReactNode> = {
  balance: <Wallet size={20} />,
  income: <Briefcase size={20} />,
  expenses: <ShoppingCart size={20} />,
  savings: <Sparkles size={20} />,
};

interface StatCardProps {
  card: StatCardType;
}

export const StatCard: React.FC<StatCardProps> = memo(({ card }) => {
  const isPositive = card.trend >= 0;

  return (
    <article
      className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800
        shadow-card hover:shadow-card-hover hover:-translate-y-0.5
        transition-all duration-200 cursor-default"
      aria-label={`${card.label}: ${card.value}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5">
            {card.label}
          </p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {card.value}
          </p>
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.iconBg}`}>
          <span className={card.iconColor}>{iconMap[card.id]}</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {isPositive ? (
          <TrendingUp size={14} className="text-emerald-500 shrink-0" />
        ) : (
          <TrendingDown size={14} className="text-rose-500 shrink-0" />
        )}
        <span
          className={`text-xs font-semibold ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}
        >
          {isPositive ? '+' : ''}{card.trend}%
        </span>
        <span className="text-xs text-slate-400">{card.trendLabel}</span>
      </div>
    </article>
  );
});

StatCard.displayName = 'StatCard';
