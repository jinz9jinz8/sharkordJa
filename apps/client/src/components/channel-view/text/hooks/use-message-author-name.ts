import { usePluginMetadata } from '@/features/server/plugins/hooks';
import { useUserById } from '@/features/server/users/hooks';
import { getRenderedUsername } from '@/helpers/get-rendered-username';
import type { TMessageAuthor } from '@sharkord/shared';

const useMessageAuthorName = (
  message: TMessageAuthor | null | undefined,
  fallback = 'Unknown'
) => {
  const pluginMetadata = usePluginMetadata(message?.pluginId);
  const user = useUserById(message?.userId ?? null);

  if (message?.pluginId) {
    return message.authorName ?? pluginMetadata?.name ?? message.pluginId;
  }

  if (user) {
    return getRenderedUsername(user);
  }

  return fallback;
};

export { useMessageAuthorName };
