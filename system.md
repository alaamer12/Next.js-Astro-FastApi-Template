**Project Code:** IFP-2025

**Timeline:** 45 Days (3 Sprints)

**Target Market:** Egypt (MVP)

**Version:** 1.0

**Last Updated:** January 2026

## 🎯 Project Goals & Objectives

### Business Goals

1. **Establish market presence** as the go-to fund comparison platform in Egypt
2. **Build user trust** through transparency and data-driven insights
3. **Create monetization path** via premium subscriptions (post-MVP)
4. **Demonstrate technical capability** for future expansion (Saudi Arabia, Turkey)

### Technical Goals

1. **Deliver working MVP** in 45 days
2. **Build maintainable architecture**
3. **Implement feature flag system** for safe features integration later

### User Experience Goals

1. **Simplify complex data** into digestible insights
2. **Provide actionable recommendations** in < few clicks
3. **Explain every decision** with human-readable reasons
4. **Responsive view experience**

---

## 👥 Target Users & Personas

### Persona 1: The Cautious Investor (Primary)

**Profile:**
- Age: 35-55
- Occupation: Salaried professional (engineer, doctor, manager)
- Investment experience: Beginner to intermediate
- Risk tolerance: Low to medium
- Goal: Preserve capital, earn better than bank savings
- Pain point: “I don’t trust recommendations without understanding why”

**User Needs:**
- Clear risk indicators
- Step-by-step guidance
- Transparent methodology
- Arabic language support

---

## 📊 Functional Requirements

### FR-1: User Management

| ID | Requirement | Priority | Notes |
| --- | --- | --- | --- |
| FR-1.1 | Users can register with email + password | 🔴 Critical | Email verification required |
| FR-1.2 | Users can log in and receive JWT token | 🔴 Critical | Token expires in 7 days |
| FR-1.3 | System supports 3 tiers: Visitor, Registered, Premium | 🔴 Critical | Tier affects content access |
| FR-1.4 | Users can reset password via email link | 🟠 High | Manual process for MVP |
| FR-1.5 | Users can update profile (name, email) | 🟡 Medium | - |
| FR-1.6 | Admin can manually upgrade user tier | 🟠 High | Premium upgrade workflow |

---

### FR-2: Fund Data Management

| ID | Requirement | Priority | Notes |
| --- | --- | --- | --- |
| FR-2.1 | System stores fund master data (name, type, manager, fees, etc.) | 🔴 Critical | 20+ fields per fund |
| FR-2.2 | Admin can create/edit/delete funds via admin panel | 🔴 Critical | Rich text editor for description |
| FR-2.3 | System stores historical prices (date, price, change %) | 🔴 Critical | Daily granularity |
| FR-2.4 | Admin can import prices via CSV upload | 🔴 Critical | Template validation |
| FR-2.5 | Admin can manually enter single price | 🔴 Critical | Override existing prices |
| FR-2.6 | System validates price data (outlier detection) | 🟠 High | Flag > 50% daily change |
| FR-2.7 | System tracks data modification audit log | 🟡 Medium | Who changed what and when |
| FR-2.8 | Web scraping infrastructure ready but disabled (FF) | 🟢 Low | Feature flag controlled |

---

### FR-3: Scoring Engine

| ID | Requirement | Priority | Notes |
| --- | --- | --- | --- |
| FR-3.1 | System calculates Performance Score (0-100) | 🔴 Critical | Based on CAGR, Alpha, Consistency |
| FR-3.2 | System calculates Risk Score (0-100) | 🔴 Critical | Based on Volatility, Max Drawdown |
| FR-3.3 | System calculates Cost Score (0-100) | 🔴 Critical | Based on management fees |
| FR-3.4 | System calculates Stability Score (0-100) | 🔴 Critical | Based on return variance |
| FR-3.5 | System calculates Diversification Score (0-100) | 🔴 Critical | Based on portfolio concentration |
| FR-3.6 | System calculates Total Score (weighted average) | 🔴 Critical | Configurable weights per profile |
| FR-3.7 | Scores use percentile ranking within peer group | 🔴 Critical | Compare within same category only |
| FR-3.8 | Admin can trigger score recalculation | 🟠 High | Batch process for all funds |
| FR-3.9 | System stores score history | 🟡 Medium | Track changes over time |

**Scoring Formula (Documented):**

```
Performance_Raw = (CAGR × 0.5) + (Alpha × 0.3) + (Consistency × 0.2)
Performance_Score = Percentile(Performance_Raw within peer group)

Risk_Raw = (Volatility × 0.6) + (Max_Drawdown × 0.4)
Risk_Score = 100 - Percentile(Risk_Raw)

Cost_Score = 100 - Percentile(Expense_Ratio)

Stability_Raw = (Recovery_Time × 0.5) + (Volatility × 0.5)
Stability_Score = 100 - Percentile(Stability_Raw)

Diversification_Score = 100 - Top_10_Holdings_Percentage

Total_Score = Σ(Factor_Score × Weight)
```

---

### FR-4: Recommendation Engine

| ID | Requirement | Priority | Notes |
| --- | --- | --- | --- |
| FR-4.1 | System presents 8-question user profile questionnaire | 🔴 Critical | Investment duration, risk, goal, etc. |
| FR-4.2 | System matches funds to user profile using rule-based algorithm | 🔴 Critical | No AI for MVP |
| FR-4.3 | System ranks recommended funds by suitability score (0-100) | 🔴 Critical | Top 10 results |
| FR-4.4 | System generates 3-5 reason bullets per recommendation | 🔴 Critical | Explainability engine |
| FR-4.5 | Visitors can fill questionnaire but must register for results | 🟠 High | Conversion funnel |
| FR-4.6 | Registered users limited to 3 recommendations/month | 🟠 High | Premium unlimited |
| FR-4.7 | System tracks recommendation usage per user | 🟠 High | Display remaining count |
| FR-4.8 | AI recommendation mode ready but disabled (FF) | 🟢 Low | `ENABLE_AI_RECOMMENDATIONS` flag |

**Recommendation Logic (Rule-Based):**

```
Suitability_Score =
  Risk_Alignment × 0.30 +
  Fund_Type_Match × 0.25 +
  Performance_Quality × 0.20 +
  Fee_Consideration × 0.15 +
  Affordability × 0.10

Disqualification Rules:
- Skip if Islamic compliance required but fund not compliant
- Skip if minimum investment > 2× user budget
- Skip if risk level incompatible (e.g., high-risk fund for conservative investor)
```

---

### FR-5: Fund Profile Pages

| ID | Requirement | Priority | Notes |
| --- | --- | --- | --- |
| FR-5.1 | Each fund has dedicated page with unique URL (/eg/fund/[id]) | 🔴 Critical | SEO-friendly |
| FR-5.2 | Page displays fixed header: name, logo, price, change %, compare button | 🔴 Critical | Sticky on scroll |
| FR-5.3 | Page has tab navigation: Details, Competing Funds, Historical Data | 🔴 Critical | 3 tabs for MVP |
| FR-5.4 | Details tab shows interactive performance chart (1W, 1M, 3M, 6M, 1Y, All) | 🔴 Critical | Recharts library |
| FR-5.5 | Details tab displays fund info card (type, manager, fees, AUM, etc.) | 🔴 Critical | Clickable manager link |
| FR-5.6 | Details tab shows rich text description (admin-managed, SEO content) | 🔴 Critical | 300-500 words |
| FR-5.7 | Details tab displays 5 score breakdowns with visual indicators | 🔴 Critical | Circular progress bars |
| FR-5.8 | Details tab shows explainability section (3-5 insights) | 🔴 Critical | Generated from scores |
| FR-5.9 | Details tab displays risk level (Low/Medium/High) with pie chart | 🔴 Critical | Color-coded |
| FR-5.10 | Details tab shows purchase/redemption info (days, platforms) | 🟠 High | Logos with links |
| FR-5.11 | Details tab includes “What if you invested 1000 EGP?” calculator | 🟠 High | Comparison with USD, Gold |
| FR-5.12 | Competing Funds tab lists same-category funds in table | 🟠 High | Performance comparison |
| FR-5.13 | Historical Data tab shows date/price/change table | 🟠 High | Pagination 50 rows |
| FR-5.14 | Permission gates hide premium content for non-premium users | 🟠 High | Show upgrade prompt |
| FR-5.15 | Related News tab ready but shows placeholder (FF) | 🟢 Low | `ENABLE_NEWS_SYSTEM` flag |
| FR-5.16 | Fund Components tab ready but shows placeholder (FF) | 🟢 Low | Requires holdings data |

---

### FR-6: Comparison Feature

| ID | Requirement | Priority | Notes |
| --- | --- | --- | --- |
| FR-6.1 | Users can add up to 5 funds to comparison | 🔴 Critical | Search-based selection |
| FR-6.2 | Comparison page shows unified data table | 🔴 Critical | All fund attributes in rows |
| FR-6.3 | System highlights best (green) and worst (red) per metric | 🟠 High | Color coding |
| FR-6.4 | Page displays normalized performance chart | 🟠 High | All start at 100 baseline |
| FR-6.5 | Page shows score radar chart (5 dimensions) | 🟠 High | Visual comparison |
| FR-6.6 | Visitors limited to 3 comparisons, then must register | 🟠 High | Tracked via session |
| FR-6.7 | Registered users have unlimited comparisons | 🟡 Medium | No limit for MVP |
| FR-6.8 | Export to PDF/image ready but disabled (FF) | 🟢 Low | Post-MVP feature |

---

### FR-7: Homepage & Navigation

| ID | Requirement | Priority | Notes |
| --- | --- | --- | --- |
| FR-7.1 | Homepage displays hero section with search bar | 🔴 Critical | Multi-filter search |
| FR-7.2 | Homepage shows 6 featured funds (admin-selected) | 🔴 Critical | Hardcoded IDs for MVP |
| FR-7.3 | Homepage displays quick stats (total funds, avg return, etc.) | 🟠 High | Real-time calculation |
| FR-7.4 | Homepage includes “What if invested 1000 EGP?” widget | 🟠 High | Comparison with assets |
| FR-7.5 | Homepage shows CTAs for registration and recommendations | 🟠 High | Conversion funnel |
| FR-7.6 | Fund list page displays all funds with filters | 🔴 Critical | Type, risk, manager filters |
| FR-7.7 | Fund list supports sorting (performance, score, fees, date) | 🟠 High | Client-side for MVP |
| FR-7.8 | Asset manager page shows all funds by manager | 🟡 Medium | Auto-generated page |
| FR-7.9 | Search works globally across funds and managers | 🟡 Medium | Debounced API calls |
| FR-7.10 | News section ready but shows placeholder (FF) | 🟢 Low | `ENABLE_NEWS_SYSTEM` flag |

---

### FR-8: Admin Panel

| ID | Requirement | Priority | Notes |
| --- | --- | --- | --- |
| FR-8.1 | Admin can log in with admin-tier credentials | 🔴 Critical | Separate from user login |
| FR-8.2 | Dashboard shows key metrics (funds count, last update, etc.) | 🔴 Critical | Overview page |
| FR-8.3 | Admin can create/edit/delete funds | 🔴 Critical | Full CRUD with validation |
| FR-8.4 | Admin can upload fund logo image | 🟠 High | Cloud storage integration |
| FR-8.5 | Admin can import fund data via CSV | 🟠 High | Bulk operations |
| FR-8.6 | Admin can upload price data via CSV | 🔴 Critical | Template-based |
| FR-8.7 | Admin can manually enter single price | 🔴 Critical | Quick update UI |
| FR-8.8 | Admin can view price history and edit/delete entries | 🟠 High | Data correction tool |
| FR-8.9 | Admin can trigger score recalculation | 🟠 High | Batch process button |
| FR-8.10 | Admin can view all users and upgrade tiers | 🟠 High | User management table |
| FR-8.11 | Admin can view audit logs (data changes) | 🟡 Medium | Track modifications |
| FR-8.12 | Admin can view/edit feature flags (read-only for MVP) | 🟡 Medium | Display current status |
| FR-8.13 | Admin can configure scoring weights per profile | 🟢 Low | Post-MVP, YAML edit for now |
| FR-8.14 | Admin can manage explainability templates | 🟢 Low | Post-MVP, hardcoded for MVP |

---

## 🔧 Non-Functional Requirements

### NFR-1: Performance

| ID | Requirement | Target | Measurement |
| --- | --- | --- | --- |
| NFR-1.1 | API response time | < 500ms (p95) | Monitoring dashboard |
| NFR-1.2 | Homepage load time | < 2 seconds (p50) | Lighthouse report |
| NFR-1.3 | Fund page load time | < 3 seconds (p50) | Lighthouse report |
| NFR-1.4 | Chart rendering time | < 1 second | User feedback |
| NFR-1.5 | Score calculation time (per fund) | < 5 seconds | Backend logs |
| NFR-1.6 | Batch score calculation (all funds) | < 5 minutes | Admin panel timer |

---

### NFR-3: Security

| ID | Requirement | Priority | Implementation |
| --- | --- | --- | --- |
| NFR-3.1 | Password hashing with bcrypt | 🔴 Critical | Min 12 rounds |
| NFR-3.2 | JWT token with expiration | 🔴 Critical | 7-day expiry |
| NFR-3.3 | HTTPS only in production | 🔴 Critical | SSL certificate |
| NFR-3.4 | SQL injection prevention | 🔴 Critical | Parameterized queries (SQLAlchemy) |
| NFR-3.5 | CORS whitelist for admin/frontend | 🔴 Critical | Specific origins only |
| NFR-3.6 | Input validation on all endpoints | 🔴 Critical | Pydantic schemas |
| NFR-3.7 | Rate limiting on auth endpoints | 🟠 High | 5 attempts/5 minutes |
| NFR-3.8 | Admin actions logged with user ID | 🟠 High | Audit trail |
| NFR-3.9 | No sensitive data in logs | 🟠 High | Mask passwords, tokens |

---

### NFR-5: Usability

| ID | Requirement | Target | Validation |
| --- | --- | --- | --- |
| NFR-5.1 | Mobile responsiveness | All pages work on 375px+ screens | Manual testing |
| NFR-5.2 | Page accessible without JavaScript | Core content visible | Progressive enhancement |
| NFR-5.3 | Arabic language support (RTL) | All UI elements support RTL | Visual QA |
| NFR-5.4 | Loading indicators | All async operations show feedback | User testing |
| NFR-5.5 | Error messages are actionable | Users know what to do next | Copy review |
| NFR-5.6 | Form validation is immediate | Real-time feedback on input | UX testing |

---

### NFR-6: Maintainability

| ID | Requirement | Target | Implementation |
| --- | --- | --- | --- |
| NFR-6.1 | Code test coverage | 80%+ backend, 60%+ frontend | Pytest, Jest |
| NFR-6.2 | API documentation | 100% endpoint coverage | Auto-generated Swagger |
| NFR-6.3 | Code comments for complex logic | Scoring/recommendation algorithms | Inline docstrings |
| NFR-6.4 | Environment configuration | All secrets in .env files | Never committed |
| NFR-6.5 | Database migrations | All schema changes via Alembic | Version controlled |
| NFR-6.6 | Logging levels | DEBUG, INFO, WARNING, ERROR | Structured logs |

---

### NFR-7: SEO & Discoverability

| ID | Requirement | Priority | Implementation |
| --- | --- | --- | --- |
| NFR-7.1 | Unique meta tags per page | 🔴 Critical | Dynamic from backend |
| NFR-7.2 | Semantic HTML structure | 🟠 High | Proper heading hierarchy |
| NFR-7.3 | XML sitemap generation | 🟠 High | Auto-updated daily |
| NFR-7.4 | Robots.txt configuration | 🟠 High | Allow search engines |
| NFR-7.5 | Structured data (JSON-LD) for funds | 🟡 Medium | Schema.org markup |
| NFR-7.6 | Alt text for all images | 🟡 Medium | Admin input required |
| NFR-7.7 | Canonical URLs | 🟡 Medium | Prevent duplicate content |

---

## 📦 Deliverables

### Phase 1: Backend Infrastructure (Days 1-15)

**Deliverable 1.1: Working FastAPI Backend**
- [ ] FastAPI application with all endpoints documented (Swagger)
- [ ] Database schema with migrations (Alembic)
- [ ] Authentication system (JWT)
- [ ] Historical data management (CSV import + manual entry)
- [ ] Feature flag system implemented
- [ ] Unit tests for core services (80% coverage)
- [ ] Health check endpoint
- [ ] Environment setup guide

**Deliverable 1.2: Scoring Engine**
- [ ] Performance score calculation
- [ ] Risk score calculation
- [ ] Cost score calculation
- [ ] Stability score calculation
- [ ] Diversification score calculation
- [ ] Weighted total score calculation
- [ ] Batch scoring CLI command
- [ ] API endpoints for scores
- [ ] Unit tests with sample data

**Deliverable 1.3: Recommendation Engine**
- [ ] User profile questionnaire schema
- [ ] Rule-based matching algorithm
- [ ] Explainability text generation
- [ ] API endpoints for recommendations
- [ ] Usage limit tracking
- [ ] Unit tests with 5 user profiles
- [ ] AI service placeholder with feature flag

---

### Phase 2: Admin Panel (Days 16-30)

**Deliverable 2.1: Astro Admin Application**
- [ ] Login page with authentication
- [ ] Dashboard with key metrics
- [ ] Navigation sidebar
- [ ] Fund management (CRUD)
- [ ] CSV import interface for funds
- [ ] Price management (CSV + manual)
- [ ] User management page
- [ ] Score recalculation trigger
- [ ] Audit log viewer
- [ ] Feature flag display (read-only)
- [ ] Responsive design for tablets

---

### Phase 3: User Platform (Days 31-45)

**Deliverable 3.1: Next.js Frontend Application**
- [ ] Homepage with all sections
- [ ] Fund list page with filters
- [ ] Individual fund pages (3 tabs)
- [ ] Comparison page
- [ ] Recommendation questionnaire + results
- [ ] Authentication pages (login, register)
- [ ] Account settings page
- [ ] Asset manager pages
- [ ] Static pages (About, Terms, Privacy)
- [ ] 404 error page
- [ ] Mobile responsive (tested on 3 devices)
- [ ] SEO meta tags implemented
- [ ] Lighthouse score > 70

---

## ✅ Definition of Done (DoD)

### For User Stories:

A user story is “Done” when:
1. ✅ **Code Complete:** All code written, reviewed, and merged to main branch
3. ✅ **Documentation Updated:** API docs, code comments, and user guide reflect changes
4. ✅ **Acceptance Criteria Met:** All ACs from user story are satisfied
5. ✅ **No Known Bugs:** No critical or high-priority bugs remain
6. ✅ **Deployed to Staging:** Feature works in staging environment
7. ✅ **Product Owner Approval:** PO has reviewed and accepted the feature
8. ✅ **Accessibility Check:** Works with keyboard navigation and screen readers
9. ✅ **Performance Check:** No degradation in load times or API response times
10. ✅ **Security Review:** No new vulnerabilities introduced

---

### For MVP Release:

The MVP is “Done” and ready to launch when:
1. ✅ **All Critical Features Complete:** FR-1 through FR-8 implemented and tested
4. ✅ **Security Hardened:** All NFR-3 requirements implemented (HTTPS, JWT, validation)
6. ✅ **Admin Panel Functional:** All fund/price management features work
7. ✅ **User Platform Functional:** All public pages accessible and responsive
8. ✅ **Scoring Engine Verified:** Scores calculated correctly for all funds (manual spot-check)
9. ✅ **Recommendation Engine Verified:** 5 test user profiles return sensible results
10. ✅ **Production Deployed:** All services running in production environment
13. ✅ **Documentation Complete:** User guide, admin manual, and API docs published
15. ✅ **Launch Checklist Complete:** All pre-launch tasks checked off

---

## 📝 User Stories

### Epic 1: User Management

**US-1.1: User Registration**

**As a** potential investor

**I want to** register for an account with email and password

**So that** I can access personalized features

**Acceptance Criteria:**
- [ ] Registration form validates email format
- [ ] Password must be 8+ characters
- [ ] System checks email uniqueness
- [ ] Verification email sent after registration
- [ ] User cannot log in until email verified
- [ ] Default tier is “registered”
- [ ] Success message displayed after registration

---

**US-1.2: User Login**

**As a** registered user

**I want to** log in with my credentials

**So that** I can access my account

**Acceptance Criteria:**
- [ ] Login form accepts email + password
- [ ] Invalid credentials show error message
- [ ] Successful login generates JWT token
- [ ] Token stored securely (httpOnly cookie)
- [ ] User redirected to homepage after login
- [ ] “Remember me” option keeps user logged in
- [ ] Last login timestamp updated in database

---

**US-1.3: Password Reset**

**As a** user who forgot my password

**I want to** reset it via email

**So that** I can regain account access

**Acceptance Criteria (MVP Simplified):**
- [ ] “Forgot password?” link on login page
- [ ] Clicking shows modal: “Contact support@platform.com to reset”
- [ ] Admin can manually reset password from admin panel
- [ ] Post-MVP: Automated email flow with token

---

### Epic 2: Fund Discovery

**US-2.1: Browse Funds**

**As a** visitor

**I want to** see all available investment funds

**So that** I can explore my options

**Acceptance Criteria:**
- [ ] Fund list page displays all active funds
- [ ] Each fund card shows: name, type, current price, 1M return, total score
- [ ] Pagination shows 20 funds per page
- [ ] Load time < 2 seconds for first page
- [ ] Mobile view shows cards in single column

---

**US-2.2: Search Funds**

**As a** visitor

**I want to** search for specific funds

**So that** I can quickly find what I’m looking for

**Acceptance Criteria:**
- [ ] Search bar visible on homepage and fund list page
- [ ] Search works by fund name or code
- [ ] “No results” message if nothing matches
- [ ] Search query persists in URL for sharing

---

**US-2.3: Filter Funds**

**As a** visitor

**I want to** filter funds by criteria

**So that** I can narrow down my options

**Acceptance Criteria:**
- [ ] Filters available: Type, Risk Level, Manager, Min Investment
- [ ] Multiple filters can be applied simultaneously
- [ ] Filter selections persist when navigating back
- [ ] “Clear all filters” button resets to default
- [ ] Results count updates as filters change
- [ ] No results message shows if all filtered out

---

### Epic 3: Fund Analysis

**US-3.1: View Fund Profile**

**As a** visitor

**I want to** see detailed information about a fund

**So that** I can evaluate if it suits my needs

**Acceptance Criteria:**
- [ ] Fund page accessible via unique URL (/eg/fund/[id])
- [ ] Page shows fund name, logo, current price, daily change %
- [ ] Performance chart displays with 6 timeframes (1W-All)
- [ ] Fund info card displays all key attributes
- [ ] Description section shows rich text content (300-500 words)
- [ ] 5 score dimensions displayed as circular progress bars
- [ ] Total score prominently displayed (large number + visual indicator)
- [ ] Explainability section shows 3-5 insights in plain language
- [ ] Risk level shown with color-coded pie chart
- [ ] Page loads in < 3 seconds
- [ ] Mobile view maintains all functionality

---

**US-3.2: Compare Fund Performance**

**As a** data-driven investor

**I want to** compare multiple funds side-by-side

**So that** I can make informed investment decisions

**Acceptance Criteria:**
- [ ] Comparison page allows adding 2-5 funds
- [ ] Fund search autocomplete in selection interface
- [ ] Unified data table shows all attributes in rows
- [ ] Best/worst values highlighted in green/red
- [ ] Normalized performance chart shows all funds starting at 100
- [ ] Score radar chart displays 5 dimensions for all funds
- [ ] Visitors limited to 3 comparisons, then shown registration prompt
- [ ] Registered users have unlimited comparisons
- [ ] Comparison state persists in URL for sharing

---

**US-3.3: View Historical Performance**

**As an** analytical investor

**I want to** see detailed price history

**So that** I can analyze long-term trends

**Acceptance Criteria:**
- [ ] Historical data tab shows date, price, daily change % in table
- [ ] Data paginated (50 rows per page)
- [ ] Date range filter allows custom period selection
- [ ] Table sorts by date (newest first by default)
- [ ] “No data” message if date range has no records
- [ ] CSV export button visible but shows “Premium feature” tooltip (MVP)

---

### Epic 4: Personalized Recommendations

**US-4.1: Get Fund Recommendations**

**As a** confused investor

**I want to** receive personalized fund recommendations

**So that** I don’t have to analyze 100+ funds myself

**Acceptance Criteria:**
- [ ] Recommendation page has clear introduction explaining the process
- [ ] Questionnaire has 8 questions, one per screen
- [ ] Progress bar shows completion (e.g., “Question 3 of 8”)
- [ ] All questions required before proceeding
- [ ] “Back” button allows reviewing previous answers
- [ ] Visitors can complete questionnaire but must register to see results
- [ ] Registered users can see results immediately
- [ ] Results page shows top 10 recommended funds
- [ ] Each recommendation displays suitability score + 3 reason bullets
- [ ] “View Fund” button on each card links to fund profile
- [ ] “Start Over” button clears responses and restarts
- [ ] Usage counter displayed: “You have X recommendations left this month”
- [ ] Process completes in < 10 seconds

---

**US-4.2: Understand Recommendation Reasons**

**As a** cautious investor

**I want to** understand why each fund was recommended

**So that** I can trust the platform’s suggestions

**Acceptance Criteria:**
- [ ] Each recommended fund shows suitability score (0-100)
- [ ] 3-5 reason bullets explain the match (e.g., “Matches your low risk preference”)
- [ ] Reasons reference user’s questionnaire answers
- [ ] Reasons reference fund’s actual scores
- [ ] Language is simple and non-technical
- [ ] No jargon without explanation
- [ ] Negative reasons also shown if relevant (e.g., “Higher fees than alternatives”)

---

### Epic 5: Admin Content Management

**US-5.1: Add New Fund**

**As an** admin

**I want to** add a new fund to the platform

**So that** users can discover and analyze it

**Acceptance Criteria:**
- [ ] “Create Fund” button on fund list page
- [ ] Form includes all required fields (name, type, manager, fees, etc.)
- [ ] Asset manager dropdown populated from database
- [ ] Rich text editor for description supports formatting
- [ ] Image upload for fund logo (max 2MB, JPG/PNG)
- [ ] Form validation shows errors before submission
- [ ] Success message after fund created
- [ ] New fund visible in admin list immediately
- [ ] Fund status defaults to “Draft” (not public until activated)

---

**US-5.2: Import Historical Prices**

**As an** admin

**I want to** bulk upload price data via CSV

**So that** I don’t have to enter hundreds of rows manually

**Acceptance Criteria:**
- [ ] CSV upload page has clear instructions
- [ ] Template CSV file downloadable
- [ ] File upload supports drag-and-drop
- [ ] Preview table shows first 10 rows before import
- [ ] Validation errors highlighted in red (e.g., missing date, invalid price)
- [ ] Import button disabled if errors detected
- [ ] Progress bar during import process
- [ ] Success summary shows: “150 rows imported, 5 duplicates skipped”
- [ ] Error report downloadable if issues occurred
- [ ] Duplicate handling: Skip or overwrite (configurable)

---

**US-5.3: Trigger Score Recalculation**

**As an** admin

**I want to** manually recalculate all fund scores

**So that** scores stay up-to-date after data changes

**Acceptance Criteria:**
- [ ] “Recalculate Scores” button on dashboard
- [ ] Confirmation modal: “This will recalculate all 50 funds. Continue?”
- [ ] Progress indicator during calculation
- [ ] Process runs in background (doesn’t block UI)
- [ ] Completion notification shows success/failure
- [ ] Timestamp of last calculation displayed on dashboard
- [ ] Audit log records who triggered recalculation and when

---

## 🚫 Out of Scope (Explicitly NOT in MVP)

### Features Deferred to Post-MVP:

1. **AI-Powered Recommendations** - Rule-based only for MVP (architecture AI-ready with FF)
2. **Web Scraping Automation** - Manual/CSV entry only for MVP
3. **News & Blog System** - Placeholder only, no content management
4. **Portfolio Tracking** - User cannot save holdings
5. **Payment Integration** - Premium upgrades are manual (admin-controlled)
6. **Email Notifications** - No automated alerts for price changes or news
7. **Multi-Country Support** - Egypt only for MVP (architecture supports it)
8. **Mobile Apps** - Web platform only (responsive design)
9. **Social Features** - User reviews, ratings, community forum
10. **Export Features** - CSV/PDF exports from comparison/history pages
11. **Watchlist** - User cannot mark funds as favorites
12. **Multi-Language** - English/Arabic static text only, no i18n system
13. **Real-Time Data** - Daily updates only, no WebSocket streaming

### Technical Debt Accepted for MVP:

1. Manual premium user upgrades (no Stripe integration)
2. Session-based comparison limit tracking (not persisted)
3. Hardcoded explainability text templates
4. No email verification enforcement (honor system)
5. No A/B testing framework
6. Simple logging (no structured log aggregation)

---

## 🎓 Acceptance Criteria - Full Platform

### Scenario: New User Journey (End-to-End)

**Given** I am a first-time visitor

**When** I complete the following actions:
1. Visit homepage
2. Browse featured funds
3. Click on a fund to view details
4. Click “Get Recommendations”
5. Complete 8-question questionnaire
6. Reach results page requiring registration
7. Register with email/password
8. Verify email
9. Log in
10. View recommended funds with reasons
11. Click “View Fund” on top recommendation
12. Add fund to comparison
13. Select 2 more funds for comparison
14. View side-by-side comparison table

**Then** I should:
- [ ] See all fund data load correctly
- [ ] Receive relevant recommendations matching my profile
- [ ] Understand why each fund was recommended
- [ ] Successfully compare funds with visual aids
- [ ] Complete entire flow in < 10 minutes
- [ ] Not encounter any errors or broken pages
- [ ] Feel confident in making an investment decision

---

### Scenario: Admin Data Management (End-to-End)

**Given** I am an admin user

**When** I complete the following actions:
1. Log in to admin panel
2. Create new fund with all details
3. Upload fund logo
4. Upload CSV with 100 price records
5. Verify preview shows correct data
6. Import price data
7. Navigate to dashboard
8. Click “Recalculate Scores”
9. Wait for completion
10. View fund in admin list showing new total score
11. Visit public fund page
12. Confirm scores visible to users

**Then** I should:
- [ ] Successfully create fund without validation errors
- [ ] See fund in database immediately
- [ ] Import all 100 prices with 0 errors
- [ ] Trigger score calculation without UI freeze
- [ ] See updated scores reflected everywhere (admin + public)
- [ ] Complete entire flow in < 10 minutes
- [ ] Have audit log showing all my actions

---

**Fund Evaluation:**

```yaml
Fund:"ABC Growth Fund"

Risk Alignment: (30 points)
-Fund risk_level:"Medium"
-User risk_tolerance:"Medium"
-Match: Perfect
-Score: 30 / 30
-Reason:"Matches your medium risk preference"

Fund Type Match: (25 points)
-Fund type:"Equity"
-User preferred_type:"Equity"
-Match: Exact
-Score: 25 / 25
-Reason:"Matches your preference for equity funds"

Performance Quality: (20 points)
-Fund total_score:68
-Threshold for full points:70
-Score: 18 / 20
-Reason:"Above-average performance metrics"

Fee Consideration: (15 points)
-Fund fees: 1.2%
-Peer average: 1.8%
-User fee_sensitivity:"Important"
-Score: 15 / 15
-Reason:"Lower fees than category average"

Affordability: (10 points)
-Fund min_investment: 1000 EGP
-User budget: 5000 EGP
-Ratio: 5.0x (comfortably affordable)
-Score: 10 / 10
-Reason:"Affordable entry point"

Total Suitability Score: 98 / 100
Recommendation Rank: #1
```

---

### Appendix D: API Endpoint Reference

**Authentication Endpoints:**

```
POST   /api/v1/auth/register          Create new user account
POST   /api/v1/auth/login             Authenticate and receive JWT
POST   /api/v1/auth/logout            Invalidate token
GET    /api/v1/auth/me                Get current user info
PUT    /api/v1/auth/profile           Update user profile
POST   /api/v1/auth/password-reset    Request password reset (MVP: returns support email)
```

**Fund Endpoints:**

```
GET    /api/v1/funds                  List all funds with filters
GET    /api/v1/funds/{id}             Get single fund details
POST   /api/v1/funds                  Create fund (admin only)
PUT    /api/v1/funds/{id}             Update fund (admin only)
DELETE /api/v1/funds/{id}             Soft delete fund (admin only)
GET    /api/v1/funds/{id}/scores      Get fund scores
GET    /api/v1/funds/{id}/prices      Get historical prices
GET    /api/v1/funds/compare          Compare multiple funds
```

**Price Data Endpoints:**

```
POST   /api/v1/prices                 Manually add single price (admin)
POST   /api/v1/prices/bulk            CSV import (admin)
PUT    /api/v1/prices/{id}            Update existing price (admin)
DELETE /api/v1/prices/{id}            Delete price (admin)
```

**Scoring Endpoints:**

```
GET    /api/v1/scores/{fund_id}       Get scores for specific fund
GET    /api/v1/scores/leaderboard     Top funds by total score
POST   /api/v1/scores/calculate       Trigger recalculation (admin)
GET    /api/v1/scores/status          Get calculation status
```

**Recommendation Endpoints:**

```
POST   /api/v1/recommendations        Submit questionnaire, get results
GET    /api/v1/recommendations/{id}   Retrieve past recommendation
GET    /api/v1/recommendations/usage  Get user's remaining quota
```

**Asset Manager Endpoints:**

```
GET    /api/v1/managers               List all asset managers
GET    /api/v1/managers/{id}          Get manager details
GET    /api/v1/managers/{id}/funds    Get all funds by manager
POST   /api/v1/managers               Create manager (admin)
PUT    /api/v1/managers/{id}          Update manager (admin)
```

**Admin Endpoints:**

```
GET    /api/v1/admin/dashboard        Dashboard metrics
GET    /api/v1/admin/users            List all users
PUT    /api/v1/admin/users/{id}/tier  Upgrade user tier
GET    /api/v1/admin/audit-logs       View audit trail
GET    /api/v1/admin/feature-flags    View feature flags (read-only)
```

**Utility Endpoints:**

```
GET    /health                        Health check
GET    /docs                          Swagger API documentation
GET    /redoc                         ReDoc API documentation
```

---

### Appendix E: Feature Flag Registry

| Flag Name | Default (MVP) | Purpose | Post-MVP Target |
| --- | --- | --- | --- |
| `ENABLE_AI_RECOMMENDATIONS` | `false` | Switch to AI-powered matching | Month 3 |
| `ENABLE_WEB_SCRAPING` | `false` | Automated price data collection | Month 2 |
| `ENABLE_MULTI_COUNTRY` | `false` | Expand beyond Egypt | Month 4 |
| `ENABLE_PORTFOLIO_TRACKING` | `false` | User portfolio management | Month 2 |
| `ENABLE_NEWS_SYSTEM` | `false` | News articles & blog | Month 3 |
| `ENABLE_SOCIAL_FEATURES` | `false` | Reviews, ratings, community | Month 6+ |
| `ENABLE_PAYMENTS` | `false` | Stripe integration | Month 3 |
| `ENABLE_ADVANCED_CHARTS` | `false` | Technical indicators | Month 4 |
| `ENABLE_EXPORT_FEATURES` | `false` | PDF/CSV exports | Month 2 |
| `ENABLE_EMAIL_NOTIFICATIONS` | `false` | Automated alerts | Month 3 |