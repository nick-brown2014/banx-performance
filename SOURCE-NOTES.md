# Original-site inventory

Reviewed the public Squarespace site at [banxperformance.com](https://www.banxperformance.com/): Home, Services, Programs, Blog (including all three posts), and Contact.

- **Brand:** Squarespace palette defines black `#000000`, white `#FFFFFF`, green `#477732`, light green `#EDF6EA`, and deep green `#203617`. The stylesheet uses Georgia for headings and Times New Roman for body copy. The rebuild retains the green/black identity but uses a condensed sans-serif display face and a simpler sans-serif body.
- **Home:** BP mark and imagery, Banks Telkamp, CSCS, Denver-based coaching at Core Progression Elite Personal Training Sloan’s Lake, four values (belief, accountability, toughness, dedication), client testimonials, and @coachbanx on Instagram and Threads.
- **Services:** Consultation, Speed Key for youth and adults, custom online training, personal training, post-rehab return-to-sport training, and performance training. The original sends consultation and service leads to Trainerize.
- **Programs:** Greenhorn (beginner training), Bolt (speed and explosiveness), and Composite (strength and endurance), with individual Trainerize checkout links. The original lists $9, $10, and $10 USD per week respectively. The checkout pages are the source of current pricing.
- **Blog:** The original had three articles credited to Johan Telkamp. The blog is no longer part of the rebuild.
- **Contact:** The original Squarespace form asks for name, email, and message. The rebuild defaults to the owner-specified inbox, `banxperformance@outlook.com`, for server-side delivery.
- **Media:** The owner supplied the BANX Performance wordmark, the BP triangle used for the favicon, and the coach portrait. The footer uses the original BP emblem sourced from Squarespace. The homepage hero is a stock [weightlifting photo from Pexels](https://www.pexels.com/photo/2261477/), not a photo of Coach Banks. Barlow Condensed and Manrope are hosted locally with their SIL Open Font licenses.

## 2026-11-30 — KNGDM rebuild

- **Pages:** Home, Personal Training, Performance Training, Testimonials, and Contact. The Services, Programs, and Blog routes are retired; `/services` permanently redirects to `/personal-training` and `/programs` to `/testimonials` (see `vercel.json`). Speed Key, Custom Online Training, and Post-Rehab are no longer offered, and online coaching has been discontinued.
- **Packages:** Personal Training sells monthly 1:1 packages (4/8/12/16 sessions at $480/$800/$1,020/$1,120 per month) and Performance Training sells hand-coached packs (Single Session, 5/10/20-Pack). Checkout links point to KNGDM's store at `elite.thekngdmsp.com`; prices come from the client and the [KNGDM private training page](https://www.kngdmsp.com/programs/private-training), prices as of 2026-11-30.
- **Location:** In-person coaching moved to KNGDM Sports Performance, 333 Inverness Drive South, Englewood, CO 80112 (previously Core Progression Elite Personal Training at Sloan's Lake, Denver).
- **Header:** The header now uses a new supplied BANX logo (`public/assets/banx-logo.webp`); the footer keeps the BANX Performance wordmark.
