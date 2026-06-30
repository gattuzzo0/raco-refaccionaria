#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================

user_problem_statement: "Build a full ecommerce storefront for a motorcycle parts & gear shop 'RACO' in Spanish, cinematic/sporty, light corporate theme (Raco Blue + Raco Orange). Home, catalog (/tienda), product detail (/producto/[slug]), wishlist (/favoritos), checkout (/checkout). GSAP RacePreloader + ZoomImage scroll-zoom. Cart+wishlist with localStorage, header counts, free-shipping logic. Real images everywhere."

metadata:
  created_by: "main_agent"
  version: "1.0"
  test_sequence: 0
  run_ui: false

backend:
  - task: "No app-specific backend (pure frontend + localStorage). Only template stub API exists."
    implemented: true
    working: "NA"
    file: "app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "low"
    needs_retesting: false
    status_history:
        -working: "NA"
        -agent: "main"
        -comment: "App has no backend logic; data lives in lib/products.js and cart/wishlist in localStorage. Backend testing not applicable."

frontend:
  - task: "Home page (hero, categories, popular products, split sections, promo, brands, newsletter)"
    implemented: true
    working: true
    file: "app/page.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        -working: true
        -agent: "main"
        -comment: "Verified visually: hero with blue studio vehicle + orange CTA, benefits row render correctly. Production build prerenders the route."
  - task: "Catalog /tienda with searchParams + client filtering, sort, mobile filters"
    implemented: true
    working: true
    file: "app/tienda/page.js, components/tienda-client.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        -working: true
        -agent: "main"
        -comment: "Verified: ?categoria=frenos pre-selects Frenos filter, shows 2 products, filter sidebar + price slider render."
  - task: "Product detail /producto/[slug] with generateMetadata, notFound, accordion, related, add-to-cart/wishlist"
    implemented: true
    working: true
    file: "app/producto/[slug]/page.js, components/product-detail-client.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        -working: true
        -agent: "main"
        -comment: "20 SSG pages prerendered in build; /producto/no-existe returns 404."
  - task: "Wishlist /favoritos and Checkout /checkout (form validation, success state, clears cart)"
    implemented: true
    working: true
    file: "app/favoritos/page.js, app/checkout/page.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        -working: true
        -agent: "main"
        -comment: "Routes return 200 and prerender. Checkout has card validation + confirmation state."
  - task: "Global store (cart/wishlist + localStorage), header live counts, CartDrawer free-shipping"
    implemented: true
    working: true
    file: "components/store-provider.jsx, components/site-header.jsx, components/cart-drawer.jsx"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        -working: true
        -agent: "main"
        -comment: "Hydration-guarded localStorage; sonner toasts on add. Header badges gated on hydrated."
  - task: "GSAP RacePreloader (hides on window load) + ZoomImage scroll-zoom"
    implemented: true
    working: true
    file: "components/race-preloader.jsx, components/zoom-image.jsx"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
        -working: true
        -agent: "main"
        -comment: "Preloader animation confirmed running (riders, speed lines, letter reveal, bar). Hides on load + safety fallback; respects reduced-motion."

test_plan:
  current_focus:
    - "Add-to-cart updates header count + opens drawer"
    - "Wishlist toggle persists and reflects in /favoritos"
    - "Catalog filters (category, tipo, brand, price, sort, search) and empty state"
    - "Checkout validation + confirmation clears cart"
  stuck_tasks: []
  test_all: false
  test_priority: "high_first"

agent_communication:
    -agent: "main"
    -message: "MVP built with JS/JSX + Tailwind v3 + Radix-shadcn (template stack) delivering the full RACO design + functionality. NOTE: serving a PRODUCTION build via 'next start' because the dev HMR websocket 502 (ingress can't proxy wss) caused a reload loop in preview. Run 'yarn build' before restarting nextjs after code changes. Backend has no app logic. Frontend automated testing NOT yet run - awaiting user go-ahead."
