# Rogya - Development Log

## Project Overview
Rogya is a calorie and nutrition tracking app built with React. The name comes from Sanskrit, meaning "health" and "well-being."

---

## November 2, 2025 - Project Planning & Tech Stack
- **Defined core features:** Meal logging, calorie tracking, daily/weekly summaries, macro tracking, weight tracking
- **Tech decisions:**
  - Frontend: React (fast iteration, excellent AI tooling support with Cursor IDE)
  - State management: React hooks (useState)
  - Styling: Tailwind CSS (utility-first, responsive design)
  - Charts: Recharts (simple, effective data visualization)
  - Icons: Lucide React (consistent, lightweight)
  - IDE: Cursor (integrated AI for faster development)
- **Reasoning:** Chose JavaScript full-stack to maximize AI-assisted coding efficiency. Tailwind + Recharts combo for rapid UI development.

---

## November 2, 2025 - Interactive Prototype - Phase 1
- **Built core calorie tracker component** with React
- **Features implemented:**
  - Meal search from hardcoded food database (12 foods)
  - Add meals with custom serving sizes
  - Daily calorie total calculation
  - Progress bar showing consumption vs goal
  - Meal categories (breakfast, lunch, dinner, snack)
  - Daily summary view
- **Lesson:** Building prototype first validated the core concept without backend complexity. Users can immediately see and interact with the idea.

---

## November 2, 2025 - Enhanced Prototype - Phase 2
- **Added macro tracking:** Protein, carbs, fat with pie chart visualization
- **Added weight tracking:** Log weight, view 7-day trend chart
- **Improved food database:** Added complete nutritional data (macros) for all foods
- **Added weekly overview:** Bar chart comparing daily consumption vs goal
- **Updated food search:** Now shows macro breakdown in results
- **Challenge:** Calculating macros accurately for custom serving sizes - solved by scaling linearly from base serving
- **Lesson:** Macros are essential for serious nutrition tracking. Visual representation (pie chart) helps users understand their macro balance.

---

## November 2, 2025 - Quick Access Features
- **Added favorites system:** Star any food for one-tap access
- **Added recently added tracking:** Last 5 logged meals displayed prominently
- **Impact:** Reduced meal entry time from ~30 seconds to ~5 seconds for repeat foods
- **Lesson:** Speed matters for habit formation. Users log more consistently when friction is low.

---

## November 2, 2025 - Quantity Modification Features
- **Favorites/Recently Added sections:** Added − / + quantity buttons and serving input fields
- **Search results:** Added quantity controls directly in search suggestions
- **Today's Meals:** Added − / + buttons to adjust logged meals, with real-time calorie/macro updates
- **All modifications:** Macros update instantly when quantity changes
- **Lesson:** Inline editing is crucial. Users shouldn't need to delete and re-add meals to adjust quantities.

---

## November 2, 2025 - Mobile Optimization
- **Responsive calorie summary card:**
  - Mobile: Focuses on "Remaining" calories (primary metric), larger font (text-6xl), vertical layout
  - Desktop: Shows consumed/remaining/goal in 3-column grid
- **Full-width design:** Better space utilization on mobile screens
- **Larger progress bar on mobile:** Easier to see at a glance
- **Lesson:** Mobile-first design thinking improves usability for all screen sizes. Hierarchy matters—show what's most actionable first.

---

## Current State
✅ **Fully functional React prototype**
- Real-time calorie and macro calculations
- Favorite foods system
- Recently added tracking
- Weight tracking with trend visualization
- Weekly calorie overview
- Mobile-responsive design
- Meal categorization
- Quantity adjustment for all meal entry points

**Status:** Ready for backend development and app store deployment planning.

---

## Next Steps
- [ ] Backend setup (Node.js/Express + PostgreSQL)
- [ ] User authentication (JWT tokens)
- [ ] Real food database integration (USDA API)
- [ ] Data persistence to database
- [ ] Deploy to web
- [ ] Convert to React Native for app stores
- [ ] iOS App Store submission
- [ ] Google Play Store submission

---

## Key Decisions Made
1. **Prototype-first approach:** Built working prototype before backend to validate UX
2. **Quantity adjustment everywhere:** Learned that friction in meal editing breaks habits
3. **Mobile-first summary:** Mobile users prioritize remaining calories, not consumed amount
4. **In-memory state for MVP:** No localStorage (Claude.ai limitation), will migrate to backend DB
5. **Cursor IDE:** AI-assisted coding dramatically accelerated development