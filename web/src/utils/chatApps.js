// The apps visitors can write to us in. Used by the Contact page and the
// floating chat button, and to order on the consumable page. `key` names the
// brand color in the first two's stylesheets, `messageParam` the link
// parameter that fills in the message.
export const CHAT_APPS = [
  { key: 'whatsapp', name: 'WhatsApp', href: 'https://wa.me/359894391038', icon: 'fa-brands fa-whatsapp', messageParam: 'text', newTab: true },
  // Opens the Viber app directly, so no new tab
  { key: 'viber', name: 'Viber', href: 'viber://chat?number=%2B359894391038', icon: 'fa-brands fa-viber', messageParam: 'draft' },
  { key: 'messenger', name: 'Messenger', href: 'https://m.me/1robobg', icon: 'fa-brands fa-facebook-messenger', messageParam: 'text', newTab: true },
];

const hrefWithMessage = ({ href, messageParam }, message) =>
  `${href}${href.includes('?') ? '&' : '?'}${messageParam}=${encodeURIComponent(message)}`;

// message: optional text the app opens with, ready to send
export const chatLinkProps = (app, message) => ({
  href: message ? hrefWithMessage(app, message) : app.href,
  ...(app.newTab && { target: '_blank', rel: 'noopener noreferrer' }),
});
