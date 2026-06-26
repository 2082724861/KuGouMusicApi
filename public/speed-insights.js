/**
 * Vercel Speed Insights initialization
 * This script loads and initializes Speed Insights for tracking web vitals
 */

// Initialize Speed Insights by injecting the tracking script
(function () {
  // Check if running in a browser environment
  if (typeof window === 'undefined') return;

  // Initialize the queue for Speed Insights
  window.siq = window.siq || [];
  window.si =
    window.si ||
    function () {
      window.siq.push(arguments);
    };

  // Get the script source based on environment
  const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  const scriptSrc = isDev ? 'https://va.vercel-scripts.com/v1/speed-insights/script.debug.js' : '/_vercel/speed-insights/script.js';

  // Load the Speed Insights script
  const script = document.createElement('script');
  script.src = scriptSrc;
  script.defer = true;
  script.dataset.sdkn = '@vercel/speed-insights';
  script.dataset.sdkv = '2.0.0';

  // Add error handling
  script.onerror = function () {
    console.warn('Failed to load Vercel Speed Insights');
  };

  // Append to head
  document.head.appendChild(script);
})();
