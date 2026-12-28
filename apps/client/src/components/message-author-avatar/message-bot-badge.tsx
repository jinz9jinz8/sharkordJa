import { memo } from 'react';

export const MessageBotBadge = memo(
  ({ pluginId }: { pluginId: string | null }) => {
    if (!pluginId) return null;

    return (
      <span
        title={pluginId}
        className="inline-flex shrink-0 items-center rounded-sm bg-primary/10 px-1.5 py-0.5 text-3xs font-medium text-primary/60 uppercase tracking-wide"
      >
        bot
      </span>
    );
  }
);
