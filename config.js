// Optional URL of the directory containing assets/. The empty string uses same-site files.
// Keep the trailing slash. No R2 account, external CDN, keys or server functions required.
window.SG_ASSET_BASE = ''

// Static hosting uses optional browser-to-browser rooms. There is no connection on page load.
// Optional self-hosted WebSocket endpoint, e.g. 'wss://your-service.example/room'.
// The private LAN script supplies 'local' on its own responses.
window.SG_ROOM_URL = ''
// Optional PeerJS settings for a separate signaling server. Empty uses the library default.
window.SG_SIGNAL = null
