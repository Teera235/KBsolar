// Only the LINE phone app can open a chat with the message already typed; computers get the add-friend page.
export const canPrefillLine = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

export const lineUrl = (text) => (canPrefillLine()
  ? `https://line.me/R/oaMessage/%40kbsolar/?${encodeURIComponent(text)}`
  : 'https://line.me/R/ti/p/@kbsolar');
