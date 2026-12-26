// Only the LINE phone app can open a chat with the message already typed; computers get the add-friend page.
export const canPrefillLine = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

const ADD_FRIEND = 'https://line.me/R/ti/p/@kbsolar';

export const lineUrl = (text) => (text && canPrefillLine()
  ? `https://line.me/R/oaMessage/%40kbsolar/?${encodeURIComponent(text)}`
  : ADD_FRIEND);

/**
 * Props for a LINE link that opens the chat with `text` typed in. The address is set at the tap: pages arrive as
 * finished HTML, where the visitor's device is not known yet, and React keeps the address it finds there.
 */
export const lineLink = (text) => ({
  href: ADD_FRIEND,
  target: '_blank',
  rel: 'noopener noreferrer',
  onClick: (e) => { e.currentTarget.href = lineUrl(text); },
});
