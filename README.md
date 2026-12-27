# AutoResQ

RoadAssist
A unified, mobile-first roadside assistance platform with two role-based
experiences:
- Customer -- find nearby mechanics, describe vehicle issues,
  choose a location, and view service providers.
- Mechanic / Roadside Assistance Partner -- manage a business
  profile, availability, services, insights, subscriptions, and
  account settings.
RoadAssist is being developed in one repository and one application. The
customer and mechanic experiences share the design system, common
components, types, utilities, validation, and data-access architecture.
Current development stage: Frontend and backend foundations use
hardcoded demo logic and local JSON seed data. Supabase integration
will be added later. Demo data, OTPs, analytics, subscriptions, and
transactions are illustrative only.

1. Source designs
The initial UI and feature references are the three supplied HTML files:
1. roadassist-customer(1).html -- customer application.
2. roadassist-mechanic(2).html -- mechanic dashboard and business
   portal.
3. roadassist-mechanic-login-signup(1).html -- mechanic login and
   registration.
Migration rules
- Inspect all three HTML files before implementing or changing their
  features.
- Preserve the existing product identity, layout intent, sections,
  labels, and functionality.
- Do not silently remove or simplify existing sections or
  interactions.
- Consolidate the two mechanic HTML designs into one mechanic
  experience with login, registration, and dashboard screens.
- Keep the customer experience separate from the mechanic experience.
- Do not embed the old pages in an iframe or use
  dangerouslySetInnerHTML as a shortcut.
- Keep the original HTML files unchanged as references.
2. Technology direction
Use a TypeScript-based web stack:
  Area                                Preferred technology
  Application                         Next.js App Router

  UI                                  React

  Language                            TypeScript, strict mode

  Styling                             Tailwind CSS

  UI primitives                       shadcn/ui and Radix UI

  Icons                               Lucide React

  Forms                               React Hook Form

  Validation                          Zod

  Async data management               TanStack Query where useful

  Charts                              Recharts

  Initial data                        Separate JSON files

  Demo persistence                    localStorage through a repository
abstraction

  Backend foundation                  Next.js server-side capabilities
and route handlers where
appropriate

  Future database and authentication  Supabase

  Unit tests                          Vitest

  End-to-end tests                    Playwright
Linting and formatting              ESLint and Prettier
Use compatible, stable package versions. Avoid adding dependencies
without a clear need.
3. One repository, two role-based experiences
The application must remain a single project and repository.
Customer experience
Suggested routes:
- /customer
- /customer/search
- /customer/mechanics/[id]
- /customer/recent
- /customer/help
- /customer/profile
Mechanic experience
Suggested routes:
- /mechanic
- /mechanic/business
- /mechanic/insights
- /mechanic/plans
- /mechanic/billing
- /mechanic/profile
Authentication
- /login is the shared demo entry point.
- Use simple hardcoded demo users and role selection for now.
- Demo OTP: 123456.
- Redirect customers and mechanics to their respective experiences
  after demo login.
- Add role-aware navigation and route checks.
- Prevent accidental navigation into the other role's interface.
Security boundary: Client-side role checks and hardcoded OTPs are
for demo development only. They are not production authentication or
authorization. Production identity and access control must be enforced
using Supabase Auth and database Row Level Security (RLS).
4. Customer feature requirements
Migrate and implement the customer HTML features, including:
- Login and demo account handling.
- Customer profile and profile editing.
- Vehicle selection and vehicle categories.
- Vehicle issue selection (one or more issues).
- Optional issue description.
- Optional image selection and local preview.
- Location selection and current-location action.
- Search radius selection.
- Nearby mechanic discovery.
- Mechanic list and map/list view switching.
- Sorting and filtering.
- Mechanic detail view.
- Recent searches.
- Notifications.
- Help and support.
- Language preferences.
- Logout.
Mechanic discovery must use mock data and support filtering based on
relevant fields such as location, radius, vehicle category, services,
availability, verification status, and rating.

Use clearly labelled illustrative coordinates and sample listings. Do
not imply that demo mechanics, locations, or availability are real.
5. Mechanic feature requirements
Migrate and implement the mechanic HTML features, including:
- Login and registration.
- Mechanic dashboard.
- Business profile and editing.
- Business type and description.
- Contact information.
- Address and location coordinates.
- Supported vehicle categories.
- Services offered.
- Operating hours and temporary closure note.
- Availability status: Available, Busy, Away, and Closed.
- Local document selection and preview.
- Verification status.
- Business analytics and performance comparisons.
- Subscription plan selection.
- Billing and payment history.
- Notifications.
- Account settings and language preferences.
- Help and support.
- Logout.
Calculate business profile completion from the actual mock profile
fields. Do not hardcode a completion percentage if it can be derived.

Analytics, plans, payment history, and verification must be explicitly
marked as demo or illustrative. Do not collect real payments or upload
documents.
6. Data rules: JSON first, Supabase later
For the current phase, store seed data in separate JSON files. Do not
place large datasets directly inside React components.

Suggested files:
src/data/mock/
├── users.json
├── customers.json
├── mechanics.json
├── vehicles.json
├── services.json
├── subscriptions.json
├── payments.json
├── notifications.json
└── analytics.json
Create TypeScript types/interfaces for all data structures.
Repository abstraction
UI components must not directly read or manipulate JSON files. Use
repository functions such as:
- getUserById()
- getCustomerProfile()
- getMechanics()
- getMechanicById()
- searchNearbyMechanics()
- updateMechanicAvailability()
- updateBusinessProfile()
- getNotifications()
- getSubscriptionHistory()
Keep the repository contract independent of the underlying data source.
Demo persistence
- Treat JSON files as initial seed data; browser code cannot write
  changes back to imported JSON files.
- Use localStorage through a dedicated client-side persistence adapter
  for suitable demo updates that should survive refreshes.
- Validate data read from localStorage.
- Handle missing, malformed, or outdated local data safely.
- Provide a way to reset demo data to the original seed state.
- Do not store passwords, real OTPs, secrets, or sensitive
  authentication credentials in localStorage.
Future Supabase integration
Later, replace or extend repository implementations to use:
- Supabase Auth for identity and OTP authentication.
- Supabase PostgreSQL for application records.
- Supabase Storage for approved images and documents.
- Row Level Security for customer, mechanic, and administrative
  permissions.
The UI should continue using the same repository contracts. Do not
couple page components to Supabase SDK calls.

Do not add real Supabase connectivity until configuration and
integration are explicitly introduced. Never commit credentials. Keep
placeholders in .env.example only.
7. Code organization and maintainability
Use a feature-based structure. A suggested starting point:
src/
├── app/
│   ├── (auth)/
│   │   └── login/
│   ├── (customer)/
│   │   └── customer/
│   ├── (mechanic)/
│   │   └── mechanic/
│   ├── api/
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   ├── common/
│   ├── layout/
│   ├── forms/
│   ├── feedback/
│   └── maps/
├── features/
│   ├── auth/
│   ├── customer/
│   ├── mechanic/
│   ├── discovery/
│   ├── vehicles/
│   └── subscriptions/
├── data/
│   ├── mock/
│   └── repositories/
├── hooks/
├── lib/
│   ├── auth/
│   ├── utils/
│   ├── validation/
│   └── constants/
├── services/
├── types/
└── styles/
tests/
This is a guide, not a reason to create empty folders or unnecessary
abstractions. Organize code around real features and responsibilities.

Rules:
- Keep components focused and reasonably small.
- Separate UI, business logic, validation, and data access.
- Use meaningful names and explicit types.
- Avoid duplicated logic and repeated style definitions.
- Avoid oversized page components.
- Avoid unnecessary any; prefer safe, explicit types.
- Do not introduce global state unless shared state genuinely requires
  it.
- Keep client and server code boundaries clear.
- Add comments for non-obvious decisions, not for every line.
8. Design system and visual consistency
Preserve the existing RoadAssist visual identity and centralize design
tokens.

Initial brand palette:

  Token            Value
  Navy             #101D32
Blue             #2563EB
Orange           #F59E0B
Background       #F4F6FA
White            #FFFFFF
Primary text     #172033
Secondary text   #69758A
Green            #16A34A
Red              #DC2626

Centralize and consistently apply:
- Colors and semantic color states.
- Font family, typography scale, font weights, and line heights.
- Heading and body text hierarchy.
- Spacing scale.
- Border radii and shadows.
- Container widths and responsive breakpoints.
- Icon sizes.
- Button and input heights.
- Z-index layers.
- Transition and animation durations.
Use Lucide React icons consistently instead of mixing arbitrary Unicode
symbols and emoji in navigation or controls. Standard icon sizes should
generally be 16px, 20px, and 24px.
Reusable components
Build and reuse components where appropriate:
- Buttons with primary, secondary, danger, disabled, and loading
  states.
- Inputs, textareas, selects, checkboxes, and radio groups.
- Cards, badges, and avatars.
- Modals, drawers, and mobile bottom sheets.
- Tabs, dropdowns, and tooltips.
- Toasts, alerts, and confirmation dialogs.
- Spinners and skeleton loaders.
- Progress bars.
- Empty and error states.
- Image preview and zoomable image viewer.
- Search inputs and filter panels.
- Pagination or load-more controls.
- Page headers and breadcrumbs.
- Responsive sidebars and bottom navigation.
Do not create multiple competing implementations of the same common
component.
9. Responsive and cross-platform requirements
Build mobile-first layouts that work in current browsers on:
- Android phones and tablets.
- iPhones and iPads.
- Windows desktops.
- macOS desktops.
Requirements:
- No unintended horizontal overflow.
- Touch-friendly controls and practical minimum touch targets around
  44--48px.
- Responsive typography, cards, grids, forms, tables, and charts.
- Correct scrolling behaviour.
- Safe-area spacing for devices with notches and home indicators.
- Support portrait and landscape orientations.
- Keyboard accessibility and visible focus indicators.
- Appropriate image sizing and responsive loading.
- Respect the prefers-reduced-motion setting.
Customer UI should prioritize mobile usability and bottom navigation.
Mechanic UI should support mobile navigation and a desktop sidebar with
responsive dashboard content.

Prepare a Progressive Web App (PWA) structure where appropriate. Do not
claim that a responsive web application automatically provides all
native iOS or Android capabilities.
10. Interaction and feedback requirements
Every visible interactive element must perform its advertised action.

Implement appropriate:
- Loading indicators and skeleton states.
- Button loading and disabled states.
- Form validation and field-level errors.
- Success, warning, and error feedback.
- Confirmation before destructive or important actions.
- Empty states and retry actions.
- Modal, drawer, and dropdown behaviour.
- Tabs and navigation.
- Search, filtering, sorting, and pagination.
- Profile completion progress.
- Image selection, preview, zoom, and close actions.
- Mock availability and profile updates.
- Clear scroll behaviour and responsive transitions.
Do not leave decorative buttons that appear functional but do nothing.
If a feature is intentionally unavailable in the demo, clearly label it
as such.
11. Security and privacy rules
Even in demo development, follow safe engineering practices:
- Never commit secrets or credentials.
- Validate user input with shared schemas.
- Safely render user-provided content.
- Avoid unsafe HTML rendering.
- Do not trust client-side role checks as production security.
- Do not expose private user information.
- Keep server-only secrets out of client bundles.
- Handle malformed data and failed operations.
- Add appropriate error boundaries.
- Keep document previews local in the demo.
- Do not imply that a local preview is a completed upload.
- Do not implement real payment collection in the demo.
Before production, implement server-side authorization and Supabase RLS
policies for all protected data.
12. Testing and quality checks
Set up and maintain:
- TypeScript type checking.
- ESLint.
- Prettier.
- Unit tests for business logic.
- Form validation tests.
- Role and navigation tests.
- Mechanic search/filter tests.
- Availability update tests.
- Profile completion calculation tests.
- Basic customer and mechanic Playwright flows.
- Responsive checks at phone, tablet, and desktop sizes.
Do not report tests as passing unless they have actually been run. Fix
introduced errors rather than suppressing checks without justification.
13. Implementation workflow
Work incrementally:
1. Inspect the repository and all three source HTML files.
2. Document existing features, sections, interactions, and design
   decisions.
3. Set up or adapt the Next.js project without deleting source
   references.
4. Establish TypeScript, Tailwind, linting, formatting, and design
   tokens.
5. Build shared components and layout primitives.
6. Implement demo authentication and role-based navigation.
7. Implement customer screens and interactions.
8. Implement mechanic screens and interactions.
9. Add JSON seed data, typed repositories, and demo persistence.
10. Complete responsive layouts and accessibility checks.
11. Add and run tests.
12. Review all routes, controls, loading states, errors, and empty
    states.
Do not attempt a risky, unreviewed rewrite of the whole repository in
one step. Verify each stage before proceeding.
14. Definition of done
A feature or implementation stage is complete only when:
- Both roles operate in the same repository and application.
- Customer and mechanic experiences have separate navigation and
  role-aware routes.
- Existing major HTML sections and intended functionality are
  retained.
- Shared components and design tokens are used consistently.
- Mock data comes from separate JSON seed files.
- Appropriate demo changes persist through the repository/persistence
  layer.
- Search, sorting, filtering, forms, and visible actions work.
- Loading, success, error, and empty states are handled.
- Mobile and desktop layouts are usable.
- No unintended horizontal overflow exists.
- No real Supabase connection or payment integration is required in
  this phase.
- Type checks, linting, and relevant tests pass.
At the end of each implementation stage, report:
1. What was implemented.
2. Files created or modified.
3. Routes and interactions completed.
4. Checks and tests actually run, with results.
5. Known limitations and remaining work.
15. Non-negotiable project rules
1. One repository and one unified application.
2. Two role-based experiences: Customer and Mechanic.
3. Preserve the supplied HTML designs and their intended functionality.
4. Use hardcoded demo logic for now.
5. Use separate JSON files for initial data.
6. Keep data access behind repository functions.
7. Make the architecture ready for later Supabase integration.
8. Prioritize code quality, maintainability, safety, and clear file
   organization.
9. Make the application responsive across Apple and Android devices as
   well as desktop browsers.
10. Implement proper interactivity, loading, image viewing, icons,
    typography, headings, scrolling, progress, colors, and reusable
    components.
11. Do not leave dead controls or claim demo actions are real backend
    operations.
12. Do not silently remove existing features or change the design
    direction.
13. Do not add real authentication, payments, document uploads, or
    Supabase connectivity in the current phase.
Primary objective: Build RoadAssist as a clean, professional,
responsive, interactive, Supabase-ready customer and mechanic platform,
starting with local JSON data and clearly identified demo logic.
