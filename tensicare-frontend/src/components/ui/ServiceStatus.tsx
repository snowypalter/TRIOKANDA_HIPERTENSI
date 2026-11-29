import React from 'react';
import { CheckCircle2, RefreshCw, WifiOff, Clock } from 'lucide-react';

export type ServiceState = 'checking' | 'online' | 'offline';

interface ServiceStatusProps {
  state: ServiceState;
  title?: string;
  description: string;
  onRetry?: () => void;
  retryLabel?: string;
  compact?: boolean;
  className?: string;
}

export const ServiceStatus: React.FC<ServiceStatusProps> = ({
  state,
  title,
  description,
  onRetry,
  retryLabel = 'Periksa Ulang',
  compact = false,
  className = '',
}) => {
  const config =
    state === 'online'
      ? {
          wrap: 'bg-[#E7F5EC] border-[#18794E]/25 text-[#1B4D4A]',
          iconWrap: 'bg-white text-[#18794E]',
          dotColor: 'bg-[#18794E]',
          badgeText: 'Layanan Terhubung',
          Icon: CheckCircle2,
        }
      : state === 'checking'
        ? {
            wrap: 'bg-[#EAF5F0] border-[#2A7B76]/25 text-[#1B4D4A]',
            iconWrap: 'bg-white text-[#2A7B76]',
            dotColor: 'bg-[#2A7B76]',
            badgeText: 'Memeriksa Layanan',
            Icon: Clock,
          }
        : {
            wrap: 'bg-[#FFF4D6] border-[#A15C07]/30 text-[#4A2B04]',
            iconWrap: 'bg-white text-[#A15C07]',
            dotColor: 'bg-[#A15C07]',
            badgeText: 'Layanan Backend Tidak Tersedia',
            Icon: WifiOff,
          };

  const { Icon } = config;

  return (
    <div
      key={state}
      role="status"
      aria-live="polite"
      className={`tc-panel-enter rounded-2xl border ${config.wrap} ${compact ? 'px-4 py-3' : 'p-4 sm:p-5'} ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className={`${config.iconWrap} relative w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-black/5`}
            aria-hidden="true"
          >
            <Icon size={18} />
            {state !== 'offline' && (
              <span
                className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ${config.dotColor} ring-2 ring-white tc-status-pulse`}
              />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold leading-snug">
              {title || config.badgeText}
            </p>
            <p className="text-xs sm:text-sm opacity-90 mt-0.5 leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            disabled={state === 'checking'}
            className="tc-press inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-white text-[#24353B] border border-[#E4E9E5] hover:bg-[#EAF5F0] hover:border-[#2A7B76]/40 text-xs font-semibold shrink-0 disabled:opacity-50 whitespace-nowrap"
          >
            <RefreshCw size={14} className={state === 'checking' ? 'animate-spin' : ''} />
            <span>{retryLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default ServiceStatus;
