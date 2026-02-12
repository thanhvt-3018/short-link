# Feature Specification: URL Shortener with Analytics

**Feature Branch**: `001-url-shortener-analytics`  
**Created**: 2026-02-11  
**Status**: Draft  
**Input**: User description: "Tạo ra spec cho ứng dụng rút gọn link có ô input để nhập link và click tạo short link. Người tạo short link có thể vào trang quản lý để xem thống kê phân tích số lượng click, nguồn, thiết bị. Có trang dashboard thống kê theo ngày/theo tuần, top click"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create a Short URL (Priority: P1)

As a user, I want to paste a long URL into an input field and click a button to generate a short, easy-to-share link.

**Why this priority**: This is the core functionality of the application. Without it, no other feature has value.

**Independent Test**: Can be tested by providing a valid URL, generating a short link, and verifying that the short link correctly redirects to the original URL. This delivers the primary value of the service.

**Acceptance Scenarios**:

1. **Given** I am on the main page, **When** I enter a valid long URL (e.g., `https://example.com/very/long/path`) into the input field and click "Shorten", **Then** the system displays a unique short URL (e.g., `short.link/xyz123`).
2. **Given** a short URL has been created, **When** I access the short URL in a browser, **Then** I am immediately redirected to the original long URL.
3. **Given** I am on the main page, **When** I enter an invalid URL (e.g., "not-a-url"), **Then** the system displays an error message indicating the URL is invalid.

---

### User Story 2 - View Link Analytics (Priority: P2)

As the creator of a short link, I want to access a management page where I can see detailed analytics for each of my links, including the number of clicks, the sources of traffic (referrers), and the types of devices used.

**Why this priority**: This feature provides direct value to users by giving them insights into how their links are performing, which is a key differentiator from a basic URL shortener.

**Independent Test**: Can be tested by creating a link, clicking it several times from different sources/devices, and then verifying that the analytics page for that link accurately displays the click count and categorizes the sources and devices.

**Acceptance Scenarios**:

1. **Given** I have created a short link and it has been clicked multiple times, **When** I navigate to my "My Links" management page, **Then** I see a list of my links with a summary of total clicks for each.
2. **Given** I am on the "My Links" page, **When** I click on a specific link to view its details, **Then** I see a detailed analytics view showing the total click count, a list of referrer domains (e.g., `twitter.com`, `facebook.com`), and a breakdown of clicks by device type (e.g., Desktop, Mobile).

---

### User Story 3 - View Analytics Dashboard (Priority: P3)

As a user, I want to see a high-level dashboard that summarizes the performance of all my links, including trends over time (daily/weekly) and a leaderboard of my most popular links.

**Why this priority**: The dashboard provides a quick, aggregated overview of performance, helping users understand overall engagement without needing to check individual links.

**Independent Test**: Can be tested by ensuring the dashboard component renders and correctly aggregates data from multiple links and clicks over a period of time.

**Acceptance Scenarios**:

1. **Given** I have multiple links with click data over the past month, **When** I navigate to the "Dashboard" page, **Then** I see a chart displaying the total number of clicks per day for the last 7 days.
2. **Given** I am on the "Dashboard" page, **When** I switch the chart view to "Weekly", **Then** the chart updates to show the total number of clicks per week for the last 4 weeks.
3. **Given** I am on the "Dashboard" page, **Then** I see a "Top Links" section that lists my 5 most-clicked links in descending order of click count.

---

### Edge Cases

- **Invalid URL submission**: The system should gracefully handle and reject non-URL strings, providing clear user feedback.
- **High-volume clicks**: How does the system handle a sudden, massive spike in clicks on a single link? Caching and rate-limiting strategies should be considered.
- **No-referrer clicks**: Clicks from sources that don't provide a referrer (e.g., direct traffic, desktop apps) should be categorized as "Direct".
- **Deleted links**: If a user deletes a link, the associated analytics data will be soft-deleted. It will be marked as "deleted" and hidden from the user, but will remain in the system to allow for potential restoration.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide an input field for users to enter a long URL.
- **FR-002**: System MUST generate a unique, shorter alias (short code) for each submitted URL.
- **FR-003**: System MUST redirect any request to a short URL to its corresponding original long URL.
- **FR-004**: System MUST log every click event for each short URL.
- **FR-005**: The click log MUST include a timestamp, the referrer source, and the user agent string (for device detection).
- **FR-006**: Authenticated users MUST be able to view a list of all URLs they have created.
- **FR-007**: System MUST display detailed analytics for each link, including total clicks, a list of referrers, and a summary of device types.
- **FR-008**: System MUST provide an analytics dashboard that visualizes aggregated click data.
- **FR-009**: The dashboard MUST display click trends over daily and weekly intervals.
- **FR-010**: The dashboard MUST display a ranked list of the user's "top" most-clicked links.

### Key Entities *(include if feature involves data)*

- **URL**: Represents a single shortened link. Key attributes include `shortCode`, `originalUrl`, `ownerId` (if users are authenticated), and `createdAt`.
- **Click**: Represents a single click event on a short URL. Key attributes include `urlId` (linking to the URL entity), `timestamp`, `referrer`, and `deviceInfo` (derived from user agent).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: URL redirection latency MUST be under 200ms on average.
- **SC-002**: The system MUST be able to ingest at least 1,000 click events per second during peak loads.
- **SC-003**: The analytics dashboard MUST load and display all its components in under 3 seconds.
- **SC-004**: The user journey for creating a short link (from pasting the URL to seeing the result) MUST be completable in under 10 seconds.

