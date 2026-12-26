# Lead tracking sample

A service firm page where every lead reaches tracking exactly once. The firm is not real and the form sends nothing.

1. `docs/tracking.js` is the only place that reports a lead. It writes `lead_form_sent` and `phone_click` to the data layer, each with its own id.
2. A form counts only after the server has accepted it, not on the button click. An empty form, repeated clicks or a failed send add nothing.
3. Two taps on the phone number within 30 seconds count as one caller.
4. Name and phone number never enter the data layer.

Test in a real browser: `node test/make-test.mjs some-folder`, then open `some-folder/index.html`. Nine checks print PASS or FAIL at the end of the page.

Not connected yet: Google Tag Manager, GA4, Google Ads and Meta. The page shows what they would receive.
