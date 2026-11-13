# Nuxt Dashboard Template - E2E Test Plan

## Application Overview

Gap analysis and proposed scenarios for the Playwright POM e2e suite of the Nuxt Dashboard Template (http://localhost:3001). Covers existing specs in e2e/tests (home, customers, inbox, settings, navigation) and proposes missing scenarios per page plus global behaviours (search, user menu, sidebar, cookie banner, error page). Assumes a fresh state: cookies not yet accepted, default data (20 customers, 20 emails, one customer row pre-selected). Scenarios are derived from the existing Page Objects and exploratory notes and should be verified in the browser before implementation.

## Test Scenarios

### 1. Home Page

**Seed:** `e2e/seed.spec.ts`

#### 1.1. Date range picker opens and shows a range

**File:** `e2e/tests/home.spec.ts`

**Steps:**
  1. Navigate to the home page and accept cookies
    - expect: The page heading 'Home' is visible
  2. Click the date range picker button
    - expect: A calendar or range popover is displayed

#### 1.2. Period select changes granularity

**File:** `e2e/tests/home.spec.ts`

**Steps:**
  1. Open the period select and choose 'weekly'
    - expect: The period select displays 'weekly'
  2. Verify the revenue chart and sales table are still visible
    - expect: Revenue chart and sales table remain visible

#### 1.3. KPI cards show value and change percentage

**File:** `e2e/tests/home.spec.ts`

**Steps:**
  1. Read each of the four stat cards
    - expect: Customers, Conversions, Revenue and Orders each show a numeric value
    - expect: Each card shows a percentage change

#### 1.4. Clicking Revenue or Orders card navigates to customers

**File:** `e2e/tests/home.spec.ts`

**Steps:**
  1. Click the Revenue stat card
    - expect: URL is /customers
  2. Go back and click the Orders stat card
    - expect: URL is /customers

#### 1.5. Sales table shows Amount in euros and status badges

**File:** `e2e/tests/home.spec.ts`

**Steps:**
  1. Read the Amount column of the sales table
    - expect: Each amount is prefixed with the euro sign
  2. Read the Status column
    - expect: Each status is 'paid' or 'failed'

#### 1.6. Quick create New mail menu item is present

**File:** `e2e/tests/home.spec.ts`

**Steps:**
  1. Click the quick create (plus) button and select 'New mail'
    - expect: The new mail action is triggered without leaving the dashboard unexpectedly

#### 1.7. Notifications button opens the notifications panel

**File:** `e2e/tests/home.spec.ts`

**Steps:**
  1. Click the notifications (bell) button
    - expect: The notifications slideover is visible
    - expect: Closing it hides the panel

### 2. Customers Page

**Seed:** `e2e/seed.spec.ts`

#### 2.1. New customer modal opens with Name and Email fields

**File:** `e2e/tests/customers.spec.ts`

**Steps:**
  1. Click 'New customer'
    - expect: Modal titled 'New customer' is visible
    - expect: Name and Email fields are visible
    - expect: Cancel and Create buttons are visible

#### 2.2. Cancel closes the new customer modal without adding a row

**File:** `e2e/tests/customers.spec.ts`

**Steps:**
  1. Read the table row count, open the modal, fill Name and Email, click Cancel
    - expect: Modal is closed
    - expect: Row count is unchanged

#### 2.3. Creating a customer with invalid data shows validation

**File:** `e2e/tests/customers.spec.ts`

**Steps:**
  1. Open the modal, leave Email empty or invalid, click Create
    - expect: Validation error is shown
    - expect: Modal stays open

#### 2.4. Creating a valid customer adds it to the table

**File:** `e2e/tests/customers.spec.ts`

**Steps:**
  1. Open the modal, fill a valid name and email, click Create
    - expect: Modal closes
    - expect: A new row with the entered name and email appears in the table

#### 2.5. Email column sort toggles order

**File:** `e2e/tests/customers.spec.ts`

**Steps:**
  1. Click the Email column sort button
    - expect: Rows are sorted ascending by email
  2. Click the sort button again
    - expect: Rows are sorted descending by email

#### 2.6. Email filter narrows rows and handles no results

**File:** `e2e/tests/customers.spec.ts`

**Steps:**
  1. Type 'alex.smith' in 'Filter emails...'
    - expect: Only rows matching the filter are displayed
  2. Type a string matching no email
    - expect: Table shows no rows or an empty-state message

#### 2.7. Delete with confirmation removes selected rows

**File:** `e2e/tests/customers.spec.ts`

**Steps:**
  1. Select a row and click Delete
    - expect: Confirmation dialog is shown
  2. Confirm deletion
    - expect: Selected row is removed
    - expect: Row count decreases by one

#### 2.8. Cancelling deletion keeps selected rows

**File:** `e2e/tests/customers.spec.ts`

**Steps:**
  1. Select a row, click Delete, then click Cancel
    - expect: Dialog closes
    - expect: Row count is unchanged

#### 2.9. Next page shows different rows

**File:** `e2e/tests/customers.spec.ts`

**Steps:**
  1. Record first row email, click 'Next page'
    - expect: Page 2 is current
    - expect: First row email differs from page 1

#### 2.10. Row actions menu lists its items

**File:** `e2e/tests/customers.spec.ts`

**Steps:**
  1. Click the row actions (kebab) button on the first row
    - expect: Dropdown menu is visible with its actions

#### 2.11. Display button toggles column visibility

**File:** `e2e/tests/customers.spec.ts`

**Steps:**
  1. Open the Display menu and hide the Location column
    - expect: Location column is no longer displayed
  2. Show the Location column again
    - expect: Location column is displayed

### 3. Inbox Page

**Seed:** `e2e/seed.spec.ts`

#### 3.1. Unread tab shows only unread emails

**File:** `e2e/tests/inbox.spec.ts`

**Steps:**
  1. Click the Unread tab
    - expect: Only unread emails are listed
  2. Compare the unread count with the sidebar badge
    - expect: Count matches the sidebar Inbox badge (4)

#### 3.2. Clicking an email opens its detail panel

**File:** `e2e/tests/inbox.spec.ts`

**Steps:**
  1. Click the first email in the list
    - expect: Detail panel shows the same sender and subject as the list item

#### 3.3. Header total matches listed email count

**File:** `e2e/tests/inbox.spec.ts`

**Steps:**
  1. Read the total count in the header and count the listed emails
    - expect: Header total equals number of listed emails (20)

### 4. Settings Page

**Seed:** `e2e/seed.spec.ts`

#### 4.1. Save changes shows a success notification

**File:** `e2e/tests/settings.spec.ts`

**Steps:**
  1. Fill name and email with valid values and click Save changes
    - expect: A success toast or message is displayed

#### 4.2. Invalid email shows an error on save

**File:** `e2e/tests/settings.spec.ts`

**Steps:**
  1. Fill email with 'invalid-email' and click Save changes
    - expect: Error message is shown under the email field

#### 4.3. Avatar Choose button is present and enabled

**File:** `e2e/tests/settings.spec.ts`

**Steps:**
  1. Locate the Choose avatar button
    - expect: Button is visible and enabled

#### 4.4. Members search filters the list

**File:** `e2e/tests/settings.spec.ts`

**Steps:**
  1. Navigate to Members and type 'Anthony' in Search members
    - expect: Only matching members are listed

#### 4.5. Member role can be changed

**File:** `e2e/tests/settings.spec.ts`

**Steps:**
  1. Change a member role from 'member' to 'owner'
    - expect: Role combobox shows 'owner'

#### 4.6. Invite people opens an invite dialog

**File:** `e2e/tests/settings.spec.ts`

**Steps:**
  1. Click 'Invite people'
    - expect: Invite dialog is visible

#### 4.7. Notification switches toggle and persist after reload

**File:** `e2e/tests/settings.spec.ts`

**Steps:**
  1. Toggle the Desktop switch on
    - expect: Desktop switch is checked
  2. Reload the page
    - expect: Desktop switch remains checked

#### 4.8. Security Update requires current password

**File:** `e2e/tests/settings.spec.ts`

**Steps:**
  1. Fill only the new password and click Update
    - expect: Validation error for current password is shown

#### 4.9. Delete account opens confirmation and Cancel keeps account

**File:** `e2e/tests/settings.spec.ts`

**Steps:**
  1. Click 'Delete account'
    - expect: Confirmation dialog is visible
  2. Click Cancel
    - expect: Dialog closes and the user remains on /settings/security

### 5. Global Behaviours

**Seed:** `e2e/seed.spec.ts`

#### 5.1. Search shortcut opens the command palette

**File:** `e2e/tests/navigation.spec.ts`

**Steps:**
  1. Click the search button or press Ctrl/Cmd+K
    - expect: Search palette is visible
  2. Press Escape
    - expect: Search palette closes and the page is unchanged

#### 5.2. User menu opens and shows its items

**File:** `e2e/tests/navigation.spec.ts`

**Steps:**
  1. Click the user menu button
    - expect: Menu is visible with user options

#### 5.3. Collapse sidebar hides labels and expand restores them

**File:** `e2e/tests/navigation.spec.ts`

**Steps:**
  1. Click 'Collapse sidebar'
    - expect: Navigation labels are hidden
  2. Expand the sidebar
    - expect: Navigation labels are visible again

#### 5.4. Accept persists consent; Opt out hides the banner for the current load only

**File:** `e2e/tests/cookies.spec.ts`

**Steps:**
  1. Click 'Accept' on the cookie banner
    - expect: Banner is no longer visible
    - expect: `cookie-consent` cookie is set to `accepted`
  2. Reload the page
    - expect: Banner does not reappear
  3. In a fresh context, click 'Opt out' on the cookie banner
    - expect: Banner is no longer visible
    - expect: No `cookie-consent` cookie is set
  4. Reload the page
    - expect: Banner reappears

#### 5.5. Unknown route shows the error page

**File:** `e2e/tests/navigation.spec.ts`

**Steps:**
  1. Navigate to /does-not-exist
    - expect: Error page is displayed with a not-found message
    - expect: Navigation links to return home are available

#### 5.6. Feedback and Help links open GitHub in a new tab

**File:** `e2e/tests/navigation.spec.ts`

**Steps:**
  1. Click Feedback and Help & Support in turn
    - expect: Each opens a popup whose URL contains github.com
