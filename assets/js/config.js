// Deployment settings. Update the URLs here when the products move.
window.IC_CONFIG = {
  // Frontend Web Application (operations console). Every "console" button points here.
  webAppUrl: 'https://innova-carty-web-app.vercel.app',
  // About-the-Product video (YouTube embed URL). Empty shows a "coming soon" notice.
  productVideoUrl: 'https://www.youtube.com/embed/pCsk4X8F9BI',
  // GitHub repository (owner/name) whose latest release carries the Android APK. Every "get the app"
  // button downloads the .apk of that release directly. Empty skips the lookup.
  appRepo: '8721-Desarrollo-de-Soluciones-IOT/innova-carty-mobile-app',
  // Fallback for the "get the app" buttons when the latest APK cannot be found (e.g. GitHub unreachable).
  appDownloadUrl: 'https://github.com/8721-Desarrollo-de-Soluciones-IOT/innova-carty-mobile-app/releases/latest',
  // Endpoint that receives the demo requests (POST JSON). Empty opens the visitor's email app instead.
  demoFormEndpoint: 'https://formsubmit.co/ajax/gustavohuanca1020@gmail.com',
  // Mailbox that receives the demo requests when there is no endpoint.
  contactEmail: 'contacto@innovacarty.pe',
  // Social networks of the product, e.g. { instagram: 'https://…', linkedin: 'https://…' }. Empty hides them.
  socialLinks: { instagram: 'https://www.instagram.com/innovacarty/', linkedin: 'https://www.linkedin.com/company/innovacarty/' },
};
