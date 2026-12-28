import { PluginAvatar } from '@/components/plugin-avatar';
import { UserAvatar } from '@/components/user-avatar';
import { usePluginMetadata } from '@/features/server/plugins/hooks';
import { resolveServerUrl } from '@/helpers/get-file-url';
import type { TMessageAuthor } from '@sharkord/shared';
import { memo } from 'react';

type TMessageAuthorAvatarProps = {
  author: TMessageAuthor;
  className?: string;
  showUserPopover?: boolean;
  showStatusBadge?: boolean;
};

const MessageAuthorAvatar = memo(
  ({
    author,
    className,
    showUserPopover,
    showStatusBadge
  }: TMessageAuthorAvatarProps) => {
    const { userId, pluginId, authorName, authorAvatarUrl } = author;
    const pluginMetadata = usePluginMetadata(pluginId);

    if (pluginId) {
      return (
        <PluginAvatar
          name={authorName ?? pluginMetadata?.name}
          avatarUrl={
            authorAvatarUrl
              ? resolveServerUrl(authorAvatarUrl)
              : pluginMetadata?.avatarUrl
          }
          className={className}
        />
      );
    }

    return (
      <UserAvatar
        userId={userId}
        className={className}
        showUserPopover={showUserPopover}
        showStatusBadge={showStatusBadge}
      />
    );
  }
);

export { MessageAuthorAvatar };
