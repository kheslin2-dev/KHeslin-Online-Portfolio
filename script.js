var contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    var nameEl = document.getElementById("name");
    var emailEl = document.getElementById("email");
    var msgEl = document.getElementById("message");
    var output = document.getElementById("formMsg");

    var name = nameEl ? nameEl.value.trim() : "";
    var email = emailEl ? emailEl.value.trim() : "";
    var msg = msgEl ? msgEl.value.trim() : "";

    if (!name || !email || !msg) {
      if (output) {
        output.textContent = "Please fill in all fields.";
        output.style.color = "red";
      }
    } else {
      if (output) {
        output.textContent = "Message sent!";
        output.style.color = "green";
      }
    }
  });
}

// Page transition: fade in on load, fade out before navigation for links with .transition-link
window.addEventListener('DOMContentLoaded', function() {
  // Remove the loading attribute so CSS transition runs (fade-in)
  try {
    document.body.removeAttribute('data-page-loading');
  } catch (e) {
    // ignore if body not found for some reason
  }

  // Attach handlers to links that should trigger the page-exit animation
  document.querySelectorAll('a.transition-link').forEach(function(link) {
    link.addEventListener('click', function(e) {
      // If the link is external or has target=_blank, let it behave normally
      if (link.target && link.target === '_blank') return;
      var href = link.href;
      if (!href) return;
      e.preventDefault();
      // Start fade-out
          document.body.setAttribute('data-page-loading', 'true');
          // Read transition duration from computed style so JS matches CSS
          var computed = window.getComputedStyle(document.body).transitionDuration || '';
          // transitionDuration may be a comma-separated list like "0.45s, 0.45s"
          var durations = computed.split(',').map(function(d) { return d.trim(); }).filter(Boolean);
          var maxMs = 450; // fallback
          if (durations.length) {
            try {
              maxMs = durations.map(function(d) {
                if (d.endsWith('ms')) return parseFloat(d);
                if (d.endsWith('s')) return parseFloat(d) * 1000;
                return parseFloat(d) * 1000;
              }).reduce(function(a, b) { return Math.max(a, b); }, 0);
            } catch (err) {
              maxMs = 450;
            }
          }
          // Small buffer
          var timeoutMs = Math.round(maxMs + 40);
          setTimeout(function() {
            window.location.href = href;
          }, timeoutMs);
    });
  });
});
