// The apps visitors can write to us in. Used by the Contact page and the
// floating chat button. `key` names the brand color in both stylesheets.
export const CHAT_APPS = [
  { key: 'whatsapp', name: 'WhatsApp', href: 'https://wa.me/359894391038', icon: 'fa-brands fa-whatsapp', newTab: true },
  // Opens the Viber app directly, so no new tab
  { key: 'viber', name: 'Viber', href: 'viber://chat?number=%2B359894391038', icon: 'fa-brands fa-viber' },
  { key: 'messenger', name: 'Messenger', href: 'https://m.me/1robobg', icon: 'fa-brands fa-facebook-messenger', newTab: true },
];

export const chatLinkProps = (app) => ({
  href: app.href,
  ...(app.newTab && { target: '_blank', rel: 'noopener noreferrer' }),
});
