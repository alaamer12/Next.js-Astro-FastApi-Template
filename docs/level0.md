**Implementation Strategy:** Lean, focused MVP delivery with rule-based intelligence and AI-ready architecture

**Status:** Planning Phase 📋

**Timeline:** 45 days (3 sprints × 15 days)

**Target Market:** Egypt only (MVP scope)

---

## 📋 Glossary

**Core Terms:**

- **Fund Profile:** Individual investment fund page with performance metrics, risk indicators, and basic analytics
- **Scoring Engine:** Rule-based mathematical system evaluating funds on 5 metrics: performance, risk, cost, stability, diversification
- **Recommendation Engine:** Rule-based matching system pairing funds with user profiles based on questionnaire responses
- **Historical Data Engine:** Backend system storing time-series fund prices for calculations and charts
- **Explainability Engine:** Rule-based system generating human-readable reasons for scores and recommendations
- **Asset Manager:** Investment company operating multiple funds
- **User Tiers:** Three access levels - Visitor (limited), Registered (enhanced), Premium (full access)
- **Permission Gates:** Content visibility control based on user tier
- **Feature Flags:** Configuration toggles enabling/disabling features without code deployment

**Feature Flag System:**

- **What are Feature Flags?** Boolean switches in configuration that enable/disable features at runtime
- **Why use them?** Allow deploying AI-ready code while keeping it disabled for MVP; enable gradual rollout without refactoring
- **How they work:** Backend checks flag status before executing optional logic; frontend shows/hides UI based on flags
- **Examples in this project:**
    - `ENABLE_AI_RECOMMENDATIONS`: Switch between rule-based and AI-powered recommendations
    - `ENABLE_WEB_SCRAPING`: Toggle automated data collection vs manual entry
    - `ENABLE_MULTI_COUNTRY`: Expand beyond Egypt market
    - `ENABLE_PORTFOLIO_TRACKING`: Enable user portfolio management features
    - `ENABLE_SOCIAL_FEATURES`: Activate user reviews and community features

**Notation:**

- **(FF)** = Feature controlled by Feature Flag
- **(NEW)** = Newly introduced in this revision
- **[DEFERRED]** = Planned for post-MVP
- **[CORE]** = Essential for MVP launch

---

## 🎯 MVP Scope Definition

**What’s IN Scope (45 days):**
- Egypt market only (single currency: EGP)
- 20-50 funds seeded manually
- Rule-based scoring and recommendations
- Basic admin panel (Astro)
- User-facing platform (Next.js)
- Manual + CSV data entry only
- Essential permission gates
- Basic authentication
- Simple comparison (up to 5 funds)
- Core fund page with 3 main tabs

**What’s OUT of Scope (Post-MVP):**
- AI-powered features (architecture ready, disabled by FF)
- Multiple countries
- Advanced portfolio tracking
- News/blog system (placeholder only)
- Mobile apps
- Payment integration (manual upgrade process)
- Complex notification system
- Advanced SEO features

---

## Sprint 1: Foundation & Backend Core (Days 1-15)

### M1.0: Project Setup & Architecture [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 1-2

**Dependencies:** None

### Deliverables:

- [ ]  **Monorepo Structure:**
    
    ```
    investment-platform/
    ├── backend/          # FastAPI
    ├── admin/            # Astro admin panel
    ├── frontend/         # Next.js user platform
    ├── packages/         # package
    └── docs/             # Technical documentation
    ```
    
- [ ]  **Environment Setup:**
    - Development Docker Compose (Postgres, Redis)
    - `.env` templates for all three apps
    - Git workflow and branch strategy
- [ ]  **Feature Flag Configuration System (FF) (NEW):**
    - `config/feature_flags.py` in backend
    - Admin UI to toggle flags (read-only for MVP)
    - Default all AI/advanced features to `False`

---

### M1.1: Database Schema & Core Models [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 3-5

**Dependencies:** M1.0

### Database Models (Postgres):

### Deliverables:

- [ ]  SQLAlchemy models with relationships
- [ ]  Alembic migration files
- [ ]  Seed script for 5 sample funds (testing data)
- [ ]  Database constraints and validations

---

### M1.2: FastAPI Core Application [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 6-8

**Dependencies:** M1.1

### Application Structure:

```
backend/app/
├── main.py                    # FastAPI entry point
├── core/
│   ├── config.py             # Settings + Feature Flags
│   ├── security.py           # JWT auth
│   ├── database.py           # DB session
│   └── feature_flags.py      # FF logic (NEW)
├── models/                   # SQLAlchemy models
├── schemas/                  # Pydantic validation
├── api/v1/
│   ├── auth.py              # Login, register
│   ├── funds.py             # Fund CRUD
│   ├── prices.py            # Historical data
│   ├── scores.py            # Scoring endpoints
│   └── admin.py             # Admin operations
├── services/
│   ├── auth_service.py
│   ├── fund_service.py
│   ├── scoring_service.py   # Rule-based scoring
│   └── recommendation_service.py  # Rule-based matching
└── utils/
    └── validators.py
```

### Deliverables:

- [ ]  **Authentication System:**
    - JWT token generation and validation
    - User registration with email/password
    - Login endpoint
    - Password hashing (bcrypt)
    - User tier validation middleware
- [ ]  **Fund API Endpoints:**
    - `GET /api/v1/funds` - List funds with filters
    - `GET /api/v1/funds/{id}` - Single fund details
    - `POST /api/v1/funds` - Create fund (admin only)
    - `PUT /api/v1/funds/{id}` - Update fund (admin only)
    - `DELETE /api/v1/funds/{id}` - Soft delete (admin only)
- [ ]  **Historical Price Endpoints:**
    - `GET /api/v1/funds/{id}/prices` - Price history with date range
    - `POST /api/v1/prices/bulk` - CSV import (admin only)
    - `POST /api/v1/prices` - Manual price entry (admin only)
- [ ]  **Health Check & Docs:**
    - `/health` endpoint
    - Auto-generated Swagger docs at `/docs`
- [ ]  **CORS Configuration** for frontend/admin access
- [ ]  **Error Handling Middleware** with structured responses

---

### M1.3: Historical Data Engine [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 9-11

**Dependencies:** M1.2

### Core Functionality:

- [ ]  **CSV Import Service:**
    - Template validation (columns: fund_code, date, price)
    - Bulk insert with transaction handling
    - Duplicate detection (fund_code + date unique)
    - Error reporting (which rows failed and why)
- [ ]  **Manual Entry API:**
    - Single price entry with validation
    - Override existing price (with audit log)
- [ ]  **Data Validation Rules:**
    - Price must be positive
    - Date cannot be future
    - Detect outliers (> 50% change in 1 day triggers warning)
- [ ]  **Data Retrieval Optimization:**
    - Efficient queries for date ranges
    - Caching for frequently accessed data (Redis)
- [ ]  **Web Scraping Preparation (FF) (NEW):**
    - Database table: `data_sources` (url, selector, schedule, active)
    - Service skeleton (empty implementation)
    - Flag: `ENABLE_WEB_SCRAPING = False`
    - Can be enabled post-MVP without refactoring

### Deliverables:

- [ ]  CSV upload endpoint with validation
- [ ]  Template CSV file for documentation
- [ ]  Manual price entry interface (API)
- [ ]  Historical data query service with caching
- [ ]  Admin audit log for data modifications

---

### M1.4: Authentication & User Management [CORE]

**Priority:** 🟠 High

**Timeline:** Days 12-13

**Dependencies:** M1.2

### Deliverables:

- [ ]  **User Registration:**
    - Email + password validation
    - Email uniqueness check
    - Default tier: “registered”
    - Basic email verification (send token, verify via link)
- [ ]  **User Login:**
    - Email/password authentication
    - JWT token with expiry (7 days)
    - Refresh token mechanism
- [ ]  **User Profile:**
    - Get current user info
    - Update profile (name, email)
    - Change password
- [ ]  **Tier Management (Admin):**
    - Endpoint to upgrade user tier
    - Manual approval workflow for premium (for MVP)
- [ ]  **Permission Middleware:**

```jsx
@require()
```

---

### M1.5: Feature Flag System Implementation (FF) (NEW)

**Priority:** 🟡 Medium

**Timeline:** Day 14

**Dependencies:** M1.2

### Deliverables:

- [ ]  **Feature Flag Configuration:**
    - `config/feature_flags.yaml`:
        
        ```yaml
        ENABLE_AI_RECOMMENDATIONS:false
        ENABLE_WEB_SCRAPING:false
        ENABLE_MULTI_COUNTRY:false
        ENABLE_PORTFOLIO_TRACKING:false
        ENABLE_NEWS_SYSTEM:false
        ENABLE_SOCIAL_FEATURES:false
        ```
        
- [ ]  **Feature Flag Service:**
    - `services/feature_flag_service.py`
    - `is_enabled(flag_name)` function
    - Caching layer (Redis) for performance
- [ ]  **Admin Read-Only UI:**
    - List all flags with current status
    - Display “Coming Soon” for disabled features
    - No toggle UI in MVP (manual YAML edit only)

---

## Sprint 2: Admin Panel & Scoring Logic (Days 16-30)

### M2.0: Astro Admin Panel Foundation [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 16-17

**Dependencies:** M1 Complete

### Application Structure:

```
admin/
├── src/
│   ├── layouts/
│   │   └── AdminLayout.astro
│   ├── pages/
│   │   ├── index.astro           # Dashboard
│   │   ├── login.astro           # Admin login
│   │   ├── funds/
│   │   │   ├── index.astro       # Fund list
│   │   │   ├── new.astro         # Create fund
│   │   │   └── [id].astro        # Edit fund
│   │   ├── prices/
│   │   │   ├── import.astro      # CSV upload
│   │   │   └── manual.astro      # Manual entry
│   │   └── users/
│   │       └── index.astro       # User management
│   ├── components/
│   │   ├── Sidebar.astro
│   │   └── FundForm.astro
│   └── lib/
│       └── api.ts                # API client
└── public/
```

### Deliverables:

- [ ]  **Admin Authentication:**
    - Login page with JWT token storage
    - Protected routes (redirect if not authenticated)
    - Admin role validation (only users with tier=“admin” can access)
- [ ]  **Dashboard Overview:**
    - Total funds count
    - Last update timestamp
    - Quick stats (average score, total AUM)
    - Recent activity log (last 10 data changes)
- [ ]  **Navigation Sidebar:**
    - Funds, Prices, Users, Settings sections
    - Active state highlighting

---

### M2.1: Fund Management Interface [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 18-20

**Dependencies:** M2.0

### Deliverables:

- [ ]  **Fund List Page:**
    - Table with: Name, Type, Manager, Price, Status, Actions
    - Search by name/code
    - Filter by type, manager, status
    - Pagination (20 per page)
    - Bulk actions: Activate, Deactivate, Delete
- [ ]  **Create Fund Form:**
    - All fund fields with validation
    - Asset manager dropdown (fetch from API)
    - Rich text editor for description (TinyMCE or similar)
    - Save & Publish
- [ ]  **Edit Fund Page:**
    - Pre-filled form with existing data
    - Update functionality
    - Delete confirmation modal
- [ ]  **CSV Bulk Import:**
    - Upload CSV with fund data
    - Preview table before import
    - Error highlighting (red rows for invalid data)
    - Import confirmation

---

### M2.2: Price Data Management [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 21-22

**Dependencies:** M2.1

### Deliverables:

- [ ]  **CSV Price Import Interface:**
    - File upload dropzone
    - Template download button
    - Validation preview (show first 10 rows)
    - Import progress indicator
    - Success/error summary report
- [ ]  **Manual Price Entry:**
    - Form: Select Fund + Date + Price
    - Validation feedback
    - Confirmation message
    - List recent entries (last 20)
- [ ]  **Price History Viewer:**
    - Select fund → view all prices in table
    - Edit price inline
    - Delete price with confirmation
    - Export to CSV

---

### M2.3: Rule-Based Scoring Engine [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 23-25

**Dependencies:** M1.3 Historical Data

### Scoring Algorithms (Pure Mathematics):

**1. Performance Score (0-100):**

```python
# Based on returns across multiple timeframes
def calculate_performance_score(fund_id):
    returns_1m = get_return(fund_id, months=1)
    returns_3m = get_return(fund_id, months=3)
    returns_1y = get_return(fund_id, months=12)
    returns_3y = get_return(fund_id, months=36)

    # Weighted average (recent returns weighted higher)
    score = (
        returns_1m * 0.4 +
        returns_3m * 0.3 +
        returns_1y * 0.2 +
        returns_3y * 0.1
    )

    # Normalize to 0-100 scale
    return normalize_score(score, min=-20, max=50)
```

**2. Risk Score (0-100):**

```python
# Based on volatility (lower is better)
def calculate_risk_score(fund_id):
    daily_returns = get_daily_returns(fund_id, months=12)
    std_dev = calculate_std_deviation(daily_returns)
    max_drawdown = calculate_max_drawdown(fund_id)

    # Lower volatility = higher score
    volatility_score = 100 - normalize_score(std_dev, min=0, max=5)
    drawdown_score = 100 - normalize_score(abs(max_drawdown), min=0, max=50)

    return (volatility_score * 0.6) + (drawdown_score * 0.4)
```

**3. Cost Score (0-100):**

```python
# Based on fees (lower fees = higher score)
def calculate_cost_score(fund_id):
    management_fee = get_fund_fee(fund_id)

    # Typical range: 0.5% - 3%
    # Lower fee = higher score
    return 100 - normalize_score(management_fee, min=0.5, max=3.0)
```

**4. Stability Score (0-100):**

```python
# Based on consistency of returns
def calculate_stability_score(fund_id):
    monthly_returns = get_monthly_returns(fund_id, months=12)

    # Calculate coefficient of variation
    mean_return = calculate_mean(monthly_returns)
    std_dev = calculate_std_deviation(monthly_returns)

    if mean_return == 0:
        return 50  # neutral score

    cv = std_dev / abs(mean_return)

    # Lower CV = more stable = higher score
    return 100 - normalize_score(cv, min=0, max=2)
```

**5. Diversification Score (0-100):**

```python
# Based on portfolio composition
def calculate_diversification_score(fund_id):
    components = get_fund_components(fund_id)

    if not components:
        return 50  # neutral if no data

    # Calculate Herfindahl-Hirschman Index (HHI)
    hhi = sum([(comp.percentage / 100) ** 2 for comp in components])

    # Lower HHI = more diversified = higher score
    # HHI ranges from 0 (perfectly diversified) to 1 (concentrated)
    return (1 - hhi) * 100
```

**6. Total Score (Weighted):**

```python
def calculate_total_score(fund_id):
    weights = {
        'performance': 0.30,
        'risk': 0.25,
        'cost': 0.15,
        'stability': 0.20,
        'diversification': 0.10
    }

    scores = {
        'performance': calculate_performance_score(fund_id),
        'risk': calculate_risk_score(fund_id),
        'cost': calculate_cost_score(fund_id),
        'stability': calculate_stability_score(fund_id),
        'diversification': calculate_diversification_score(fund_id)
    }

    total = sum([scores[key] * weights[key] for key in weights])
    return round(total, 2)
```

### Deliverables:

- [ ]  Scoring service implementation (`services/scoring_service.py`)
- [ ]  Batch scoring command (calculate scores for all funds)
- [ ]  API endpoints:
    - `GET /api/v1/scores/{fund_id}` - Get fund scores
    - `POST /api/v1/scores/calculate` - Trigger recalculation (admin)
    - `GET /api/v1/scores/leaderboard` - Top funds by total score
- [ ]  Scoring weights configuration (editable YAML file)
- [ ]  Unit tests for each scoring function
- [ ]  Admin UI to view scores and trigger recalculation

---

### M2.4: Rule-Based Recommendation Engine [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 26-28

**Dependencies:** M2.3 Scoring Engine

### User Questionnaire (8 Questions):

1. **Investment Duration:** Short (< 1 year), Medium (1-3 years), Long (> 3 years)
2. **Risk Tolerance:** Low, Medium, High
3. **Investment Goal:** Capital preservation, Income, Growth, Balanced
4. **Preferred Fund Type:** Equity, Fixed Income, Balanced, Money Market, Mixed
5. **Minimum Investment Amount:** < 1000 EGP, 1000-5000, 5000-10000, > 10000
6. **Fee Sensitivity:** Very important, Important, Neutral, Not important
7. **Management Company Preference:** Specific manager or No preference
8. **Islamic Compliance:** Required, Preferred, Neutral

### Matching Algorithm (Rule-Based):

```python
def recommend_funds(user_profile):
    """
    Returns ranked list of funds with explanation
    """
    all_funds = get_all_active_funds(country="EG")
    scored_funds = []

    for fund in all_funds:
        suitability_score = 0
        reasons = []

        # Rule 1: Risk alignment (weight: 30%)
        if user_profile.risk_tolerance == "Low":
            if fund.risk_level in ["Low", "Medium-Low"]:
                suitability_score += 30
                reasons.append("Matches your low risk preference")
        elif user_profile.risk_tolerance == "Medium":
            if fund.risk_level in ["Medium-Low", "Medium", "Medium-High"]:
                suitability_score += 30
                reasons.append("Aligned with medium risk tolerance")
        elif user_profile.risk_tolerance == "High":
            if fund.risk_level in ["Medium-High", "High"]:
                suitability_score += 30
                reasons.append("Suitable for high risk tolerance")

        # Rule 2: Fund type alignment (weight: 25%)
        if fund.type == user_profile.preferred_type or user_profile.preferred_type == "Mixed":
            suitability_score += 25
            reasons.append(f"Matches your preference for{fund.type} funds")

        # Rule 3: Performance-based (weight: 20%)
        if fund.scores.total_score >= 70:
            suitability_score += 20
            reasons.append("Strong overall performance and metrics")
        elif fund.scores.total_score >= 50:
            suitability_score += 10

        # Rule 4: Fee consideration (weight: 15%)
        if user_profile.fee_sensitivity in ["Very important", "Important"]:
            if fund.fees <= 1.5:
                suitability_score += 15
                reasons.append("Low management fees")
        else:
            suitability_score += 15  # neutral

        # Rule 5: Minimum investment (weight: 10%)
        if fund.minimum_investment <= user_profile.max_initial_investment:
            suitability_score += 10
            reasons.append("Affordable entry point")

        # Disqualification rules
        if user_profile.islamic_compliance == "Required" and not fund.is_islamic:
            continue  # Skip non-compliant funds

        if fund.minimum_investment > user_profile.max_initial_investment * 2:
            continue  # Skip if way over budget

        scored_funds.append({
            'fund': fund,
            'suitability_score': suitability_score,
            'reasons': reasons
        })

    # Sort by suitability score (descending)
    scored_funds.sort(key=lambda x: x['suitability_score'], reverse=True)

    # Return top 10
    return scored_funds[:10]
```

### AI-Ready Architecture (FF) (NEW):

```python
# services/recommendation_service.py

def get_recommendations(user_profile):
    if feature_flags.is_enabled('ENABLE_AI_RECOMMENDATIONS'):
        return ai_recommendation_service.get_recommendations(user_profile)
    else:
        return rule_based_recommendation_service.get_recommendations(user_profile)

# This structure allows switching to AI without refactoring
# Just implement ai_recommendation_service and flip the flag
```

### Deliverables:

- [ ]  User profile schema (Pydantic model for questionnaire)
- [ ]  Rule-based recommendation service
- [ ]  API endpoints:
    - `POST /api/v1/recommendations` - Submit questionnaire, get results
    - `GET /api/v1/recommendations/{id}` - Retrieve past recommendation
- [ ]  Explainability service (generates reasons list)
- [ ]  Recommendation usage limit tracking (3 per month for registered, unlimited for premium)
- [ ]  AI service placeholder with feature flag check
- [ ]  Unit tests for matching algorithm

---

### M2.5: Sprint 2 Testing & Integration

**Priority:** 🟠 High

**Timeline:** Days 29-30

**Dependencies:** All M2 tasks

### Deliverables:

- [ ]  Integration tests: Admin → Backend API
- [ ]  Scoring engine tests with sample data
- [ ]  Recommendation engine tests with 5 user profiles
- [ ]  Manual testing of admin workflows
- [ ]  Bug fixes from testing
- [ ]  Sprint 2 retrospective

---

## Sprint 3: User Platform & Launch (Days 31-45)

### M3.0: Next.js Platform Foundation [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 31-32

**Dependencies:** M2 Complete

### Application Structure:

```
frontend/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── (public)/
│   │   ├── page.tsx              # Homepage
│   │   ├── funds/
│   │   │   ├── page.tsx          # Fund list
│   │   │   └── [id]/
│   │   │       └── page.tsx      # Fund profile
│   │   ├── compare/
│   │   │   └── page.tsx          # Comparison page
│   │   ├── recommend/
│   │   │   └── page.tsx          # Recommendation flow
│   │   └── managers/
│   │       └── [id]/page.tsx     # Manager profile
│   └── (dashboard)/
│       └── account/              # User settings
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── FundCard.tsx
│   ├── PerformanceChart.tsx
│   └── ComparisonTable.tsx
├── lib/
│   ├── api.ts                    # API client
│   └── auth.ts                   # Auth helpers
└── public/
```

### Deliverables:

- [ ]  Next.js 16 App Router setup
- [ ]  Tailwind CSS configuration
- [ ]  Responsive layout component
- [ ]  Authentication context provider
- [ ]  API client with JWT token handling
- [ ]  Loading states and error boundaries
- [ ]  Basic SEO configuration (metadata)

---

### M3.1: Homepage [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 33-34

**Dependencies:** M3.0

### Page Sections:

- [ ]  **Hero Section:**
    - Main headline: “Find the Best Investment Funds in Egypt”
    - Search bar with fund name/code filter
    - CTA buttons: “Explore Funds” and “Get Recommendations”
- [ ]  **Featured Funds:**
    - 6 fund cards (admin-selected, hardcoded IDs for MVP)
    - Each card shows: Name, Type, Price, 1M return %, Total score
    - Click → Fund profile page
- [ ]  **Quick Stats:**
    - Total funds available
    - Average return (across all funds)
    - Best performer this month
- [ ]  **“What if you invested 1000 EGP?” Widget:**
    - Show returns for: Avg Fund, USD, Gold (hardcoded comparison)
    - Interactive timeframe selector (1M, 3M, 6M, 1Y)
    - Bar chart visualization
- [ ]  **Call-to-Action:**
    - Free registration banner
    - Premium features preview
- [ ]  **Footer:**
    - Links: About, Contact, Terms, Privacy
    - Social media icons (placeholders)

---

### M3.2: Fund List & Search [CORE]

**Priority:** 🔴 Critical

**Timeline:** Day 35

**Dependencies:** M3.1

### Deliverables:

- [ ]  **Fund List Page (`/funds`):**
    - Grid of fund cards (20 per page)
    - Pagination controls
- [ ]  **Filters Sidebar:**
    - Fund type (checkbox group)
    - Risk level (Low, Medium, High)
    - Minimum investment (slider)
    - Asset manager (dropdown)
- [ ]  **Sort Options:**
    - Best performance
    - Highest score
    - Lowest fees
    - Newest funds
- [ ]  **Search Bar:**
    - Real-time search by name/code
    - Debounced API calls

---

### M3.3: Individual Fund Page [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 36-38

**Dependencies:** M3.2

**Tab 2: Competing Funds:**
* [ ] Table of funds in same category
* [ ] Columns: Name, 1M %, 3M %, 6M %, 1Y %, Total Score
* [ ] Highlight current fund in table
* [ ] Quick “Add to Compare” button per row

**Tab 3: Historical Performance:**
* [ ] Data table: Date | Price | Daily Change %
* [ ] Date range filter (start/end date pickers)
* [ ] Pagination (50 rows per page)
* [ ] [DEFERRED: Export to CSV]

**Permission Gates:**
* [ ] Visitors: Can view all tabs but comparison limit (3 times, then register prompt)
* [ ] Registered: Full access to fund pages
* [ ] Premium: Future features placeholder (e.g., advanced analytics)

---

### M3.4: Comparison Page [CORE]

**Priority:** 🟠 High

**Timeline:** Day 39

**Dependencies:** M3.3

### Deliverables:

- [ ]  **Fund Selection:**
    - Add up to 5 funds via search
    - Drag to reorder
    - Remove fund button
- [ ]  **Comparison Table:**
    - Rows: All fund attributes (type, fees, risk, AUM, etc.)
    - Columns: Each selected fund
    - Highlight best value per row (green) and worst (red)
- [ ]  **Performance Comparison Chart:**
    - Normalized line chart (all start at 100)
    - Show 1-year performance
    - Legend with fund names
- [ ]  **Score Comparison:**
    - Radar chart comparing 5 score dimensions
    - Side-by-side bar chart for total scores
- [ ]  **Usage Limit Enforcement:**
    - Visitors: 3 comparisons, then “Register to continue”
    - Registered: Unlimited
    - Track via session storage (client-side, simple)

---

### M3.5: Recommendation System Interface [CORE]

**Priority:** 🔴 Critical

**Timeline:** Days 40-41

**Dependencies:** M2.4 Recommendation Engine

### User Flow:

- [ ]  **Step 1: Welcome Screen:**
    - Brief explanation of the questionnaire
    - “Start” button
- [ ]  **Step 2: Questionnaire (8 questions):**
    - Multi-step form (one question per screen)
    - Progress bar at top
    - Validation per step
    - “Back” and “Next” buttons
- [ ]  **Step 3: Processing:**
    - Loading animation (2-3 seconds)
    - “Analyzing funds…” message
- [ ]  **Step 4: Results Page:**
    - Top 10 recommended funds as cards
    - Each card shows:
        - Fund name, type, total score
        - Suitability score (out of 100)
        - 3 reason bullets (from explainability engine)
    - “View Fund” button on each card
    - “Add to Comparison” checkbox
    - “Start Over” button
- [ ]  **Usage Limit:**
    - Visitors: Show questionnaire, require registration before results
    - Registered: 3 recommendations per month
    - Premium: Unlimited
    - Display counter: “You have X recommendations left this month”

---

### M3.6: Authentication Pages [CORE]

**Priority:** 🟠 High

**Timeline:** Day 42

**Dependencies:** M1.4 Auth Backend

### Deliverables:

- [ ]  **Login Page:**
    - Email + Password form
    - “Forgot password?” link (shows “Contact support” modal for MVP)
    - “Don’t have an account? Register” link
    - JWT token stored in httpOnly cookie
- [ ]  **Registration Page:**
    - Full name, Email, Password, Confirm Password
    - Terms acceptance checkbox
    - Email verification notice after signup
    - Auto-login after verification
- [ ]  **Account Settings Page:**
    - Display user info (name, email, tier)
    - Change password form
    - [DEFERRED: Upgrade to premium button]
    - Logout button

---

### M3.7: Additional Pages (Minimal MVP) [CORE]

**Priority:** 🟡 Medium

**Timeline:** Day 43

**Dependencies:** M3.6

### Deliverables:

- [ ]  **About Page:**
    - Platform mission and vision
    - Team section (placeholder text)
    - Contact information
- [ ]  **Terms & Privacy Pages:**
    - Legal text (placeholder - client to provide)
    - Simple markdown rendering
- [ ]  **404 Page:**
    - Custom “Fund not found” page
    - Back to homepage button