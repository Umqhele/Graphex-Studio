(() => {
  "use strict";
  const form = document.getElementById("projectForm");
  if (!form) return;
  const note = document.getElementById("formNote");
  const btn = form.querySelector('button[type="submit"]');
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const payload = {
      name: d.get("name"),
      email: d.get("email"),
      company: d.get("company") || "—",
      phone: d.get("phone") || "—",
      service: d.get("service"),
      budget: d.get("budget") || "—",
      message: d.get("message"),
      _subject: "New project enquiry — " + d.get("name"),
      _template: "table",
      _captcha: "false",
    };
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Sending...";
    }
    if (note) note.textContent = "Sending your brief...";
    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/angelnyilika@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        },
      );
      const data = await res.json().catch(() => null);
      if (res.ok) {
        form.reset();
        if (note)
          note.textContent =
            "Thanks — your brief was sent to angelnyilika@gmail.com. We will get back to you ASAP.";
        if (btn) {
          btn.innerHTML = 'Sent <span class="arrow">✓</span>';
        }
      } else {
        throw new Error((data && data.message) || "Request failed");
      }
    } catch (err) {
      if (note)
        note.innerHTML =
          'Could not send automatically. Please email us directly at <a href="mailto:angelnyilika@gmail.com">angelnyilika@gmail.com</a> or call 076 836 9380.';
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = 'Send project brief <span class="arrow">↗</span>';
      }
    }
  });
})();
(() => {
  "use strict";
  const form = document.getElementById("projectForm");
  if (!form) return;
  const note = document.getElementById("formNote");
  const btn = form.querySelector('button[type="submit"]');
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const payload = {
      name: d.get("name"),
      email: d.get("email"),
      company: d.get("company") || "—",
      phone: d.get("phone") || "—",
      service: d.get("service"),
      budget: d.get("budget") || "—",
      message: d.get("message"),
      _subject: "New project enquiry — " + d.get("name"),
      _template: "table",
      _captcha: "false",
    };
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Sending...";
    }
    if (note) note.textContent = "Sending your brief...";
    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/angelnyilika@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        },
      );
      const data = await res.json().catch(() => null);
      if (res.ok) {
        form.reset();
        if (note)
          note.textContent =
            "Thanks — your brief was sent to angelnyilika@gmail.com. We will get back to you ASAP.";
        if (btn) {
          btn.innerHTML = 'Sent <span class="arrow">✓</span>';
        }
      } else {
        throw new Error((data && data.message) || "Request failed");
      }
    } catch (err) {
      if (note)
        note.innerHTML =
          'Could not send automatically. Please email us directly at <a href="mailto:angelnyilika@gmail.com">angelnyilika@gmail.com</a> or call 076 836 9380.';
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = 'Send project brief <span class="arrow">↗</span>';
      }
    }
  });
})();
