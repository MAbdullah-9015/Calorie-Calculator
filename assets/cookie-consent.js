/**
 * GDPR Cookie Consent Banner
 * CalorieCalculator.uk
 */

(function() {
  'use strict';

  const COOKIE_NAME = 'cc_consent';
  const COOKIE_EXPIRY_DAYS = 365;

  // Check if consent already given
  function getConsent() {
    const match = document.cookie.match(new RegExp('(^| )' + COOKIE_NAME + '=([^;]+)'));
    return match ? match[2] : null;
  }

  // Set consent cookie
  function setConsent(value) {
    const date = new Date();
    date.setTime(date.getTime() + (COOKIE_EXPIRY_DAYS * 24 * 60 * 60 * 1000));
    document.cookie = COOKIE_NAME + '=' + value + ';expires=' + date.toUTCString() + ';path=/;SameSite=Lax';
  }

  // Enable Google Analytics
  function enableAnalytics() {
    window['ga-disable-G-XQ2R6HLC3W'] = false;
  }

  // Disable Google Analytics
  function disableAnalytics() {
    window['ga-disable-G-XQ2R6HLC3W'] = true;
    // Clear existing GA cookies
    document.cookie = '_ga=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.' + window.location.hostname;
    document.cookie = '_ga_XQ2R6HLC3W=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.' + window.location.hostname;
  }

  // Create and show banner
  function showBanner() {
    const banner = document.createElement('div');
    banner.id = 'cookie-consent-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-labelledby', 'cc-title');
    banner.setAttribute('aria-describedby', 'cc-desc');
    
    banner.innerHTML = `
      <div class="cc-content">
        <div class="cc-text">
          <h3 id="cc-title">🍪 Cookie Consent</h3>
          <p id="cc-desc">We use cookies to analyse site traffic and improve your experience. We also use cookies for advertising purposes. By clicking "Accept All", you consent to our use of cookies. You can manage your preferences or reject non-essential cookies.</p>
          <a href="/privacy.html" class="cc-link">Read our Privacy Policy</a>
        </div>
        <div class="cc-buttons">
          <button type="button" class="cc-btn cc-btn--primary" id="cc-accept-all">Accept All</button>
          <button type="button" class="cc-btn cc-btn--secondary" id="cc-reject">Reject Non-Essential</button>
          <button type="button" class="cc-btn cc-btn--text" id="cc-manage">Manage Preferences</button>
        </div>
      </div>
      
      <div class="cc-preferences" id="cc-preferences" hidden>
        <div class="cc-pref-header">
          <h4>Cookie Preferences</h4>
          <button type="button" class="cc-close" id="cc-close-prefs" aria-label="Close preferences">&times;</button>
        </div>
        <div class="cc-pref-options">
          <label class="cc-option">
            <input type="checkbox" checked disabled>
            <span class="cc-option-text">
              <strong>Essential Cookies</strong>
              <small>Required for the website to function. Cannot be disabled.</small>
            </span>
          </label>
          <label class="cc-option">
            <input type="checkbox" id="cc-analytics" checked>
            <span class="cc-option-text">
              <strong>Analytics Cookies</strong>
              <small>Help us understand how visitors use our site (Google Analytics).</small>
            </span>
          </label>
          <label class="cc-option">
            <input type="checkbox" id="cc-advertising" checked>
            <span class="cc-option-text">
              <strong>Advertising Cookies</strong>
              <small>Used to show relevant ads (Google AdSense).</small>
            </span>
          </label>
        </div>
        <div class="cc-pref-buttons">
          <button type="button" class="cc-btn cc-btn--primary" id="cc-save-prefs">Save Preferences</button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);

    // Event listeners
    document.getElementById('cc-accept-all').addEventListener('click', function() {
      setConsent('all');
      enableAnalytics();
      hideBanner();
    });

    document.getElementById('cc-reject').addEventListener('click', function() {
      setConsent('essential');
      disableAnalytics();
      hideBanner();
    });

    document.getElementById('cc-manage').addEventListener('click', function() {
      document.getElementById('cc-preferences').hidden = false;
    });

    document.getElementById('cc-close-prefs').addEventListener('click', function() {
      document.getElementById('cc-preferences').hidden = true;
    });

    document.getElementById('cc-save-prefs').addEventListener('click', function() {
      const analytics = document.getElementById('cc-analytics').checked;
      const advertising = document.getElementById('cc-advertising').checked;
      
      if (analytics && advertising) {
        setConsent('all');
        enableAnalytics();
      } else if (analytics) {
        setConsent('analytics');
        enableAnalytics();
      } else if (advertising) {
        setConsent('advertising');
        disableAnalytics();
      } else {
        setConsent('essential');
        disableAnalytics();
      }
      
      hideBanner();
    });

    // Show banner with animation
    requestAnimationFrame(function() {
      banner.classList.add('cc-visible');
    });
  }

  function hideBanner() {
    const banner = document.getElementById('cookie-consent-banner');
    if (banner) {
      banner.classList.remove('cc-visible');
      setTimeout(function() {
        banner.remove();
      }, 300);
    }
  }

  // Initialize
  function init() {
    const consent = getConsent();
    
    if (!consent) {
      // No consent yet - disable tracking until consent given
      disableAnalytics();
      // Show banner after page load
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', showBanner);
      } else {
        showBanner();
      }
    } else if (consent === 'essential') {
      disableAnalytics();
    } else {
      enableAnalytics();
    }
  }

  init();
})();
