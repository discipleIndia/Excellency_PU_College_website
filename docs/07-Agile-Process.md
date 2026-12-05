# 07 · Agile Process (Scrum-lite)

## 1. Roles
| Role | Person |
|---|---|
| Product Owner | Director, Excellency PU College — prioritises the backlog, accepts stories |
| Scrum Master / Developer | Website developer — plans sprints, builds, tests, deploys |
| Stakeholders | Admission office, Trust, Advisory Board |

## 2. Cadence
* **Sprint length:** 1 week. **Planning** (Mon, 30 min) → **daily async update** → **review/demo** on the preview
  build (Fri) → **retrospective** (15 min).
* Work items live as GitHub Issues with labels `feature`, `content`, `bug`, `seo`, `security`; a GitHub Project board
  with columns **Backlog → Ready → In progress → Review → Done**.
* Branching: `main` is always deployable; work on `feature/<short-name>` branches, merge by pull request after tests pass.

## 3. Definition of Ready
Story has a user-facing goal, acceptance criteria, content supplied (text/photos), and is small enough for one sprint.

## 4. Definition of Done
- [ ] Acceptance criteria met and demoed on desktop + mobile.
- [ ] `npm test` passes; new logic has tests.
- [ ] `npm run build` passes (pre-render, sitemap).
- [ ] Responsive check at 360, 768, 1024, 1440 px.
- [ ] Docs updated (this folder + CHANGELOG).
- [ ] Deployed with `npm run deploy`; live site spot-checked.

## 5. Release history as sprints

| Sprint | Goal | Stories (done) |
|---|---|---|
| 1 | MVP website | Home, About, Academics, Admissions, Facilities, Gallery, Contact; GitHub Pages deploy |
| 2 | Lead generation & content | Logo, integrated courses (JEE/NEET/IPMAT/CA), syllabus viewer, 4-step admission, 60 % eligibility, contact from visiting card, map, welcome popup → Google Sheets, aptitude test, campus life |
| 3 | Leadership | "About Director" with LinkedIn, Instagram |
| 4 (v2.0) | Institutional & production readiness | Bigger logo; Indian students photo; Five E's motto; About Trust/College/Advisory Board; course sequence + CET & CUET; Scholarship Test with father details and school search; popup scholarship link; Admissions via Apply Now; Faculty menu; campus without stock images; 2nd email, socials, directions; responsive overhaul; SEO pre-rendering; security hardening; automated tests; documentation; custom domain |

## 6. Product backlog (next)
| Priority | Story | Notes |
|---|---|---|
| High | As a parent I want to read the principal's real message | Needs name, photo, text |
| High | As a visitor I want an exact map pin | Paste coordinates in `site.js` |
| High | As the college I want real campus photos | Add to `gallery` / `facilities` |
| Medium | As a student I want faculty profiles | Fill `faculty` data |
| Medium | As the office I want Facebook/YouTube links | `site.social` |
| Medium | As the office I want an email alert for each scholarship test | Apps Script `MailApp` trigger |
| Low | As an admin I want to edit notices without code | Read notices from a published Google Sheet |
| Low | As a candidate I want a randomised question set | Larger bank + shuffle |

## 7. User story template
```
As a <role>, I want <capability>, so that <benefit>.
Acceptance criteria:
  Given <context> When <action> Then <result>
```
Example — *As a candidate, I want to search my school by typing part of its name, so that I don't have to scroll a long
list.* Given the scholarship form, when I type "delhi north", then "Delhi Public School Bangalore North" is suggested;
when my school is missing, then I can choose **Others** and type it.
