/** Every outside address the page links to, in one place. */
export const site = {
  portal: 'https://portal.romevi.net',
  /** The portal's Downloads page: the launcher for Windows and Linux, and the server. The launcher's own updater points here. */
  download: 'https://portal.romevi.net/downloads',
  register: 'https://portal.romevi.net/register',
  privacy: 'https://portal.romevi.net/privacy',
  docs: 'https://docs.romevi.net',
  /**
   * The community on Fluxer. Empty until the invite is chosen: the page then says the community
   * opens soon and shows no link. Put the invite URL here (https://fluxer.gg/...).
   */
  community: '',
} as const;
