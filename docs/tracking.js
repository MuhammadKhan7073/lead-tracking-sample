// The only place that reports leads. Tag Manager reads window.dataLayer.
window.dataLayer = window.dataLayer || [];
const track = (() => {
  const lastTap = {};
  const id = () => crypto.randomUUID();
  return {
    // Call this only after the server has accepted the form, never on the button click.
    lead(job) { dataLayer.push({ event: 'lead_form_sent', event_id: id(), lead_type: job }); },
    // Two taps on the same number within 30 seconds are one caller.
    call(place, now = Date.now()) {
      if (now - (lastTap.call ?? -Infinity) < 30000) return false;
      lastTap.call = now;
      dataLayer.push({ event: 'phone_click', event_id: id(), click_place: place });
      return true;
    }
  };
})();
