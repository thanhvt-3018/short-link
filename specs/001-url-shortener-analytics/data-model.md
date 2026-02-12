# Data Model: URL Shortener

**Source**: [spec.md](spec.md)

This document outlines the data structures for the URL shortener application based on the entities defined in the feature specification.

## Entities

### 1. URL

Represents a single shortened link created by a user.

- **`id`** (string, UUID): A unique identifier for the database entry.
- **`short_code`** (string): The unique, randomly generated string used in the short URL (e.g., `xyz123`). This will be indexed for fast lookups.
- **`original_url`** (string): The full-length URL that the user originally provided.
- **`owner_id`** (string, nullable): The identifier for the user who created the link. For this mock implementation, this can be a static string like `"mock_user"`.
- **`created_at`** (datetime): The timestamp when the link was created.
- **`is_deleted`** (boolean): A flag for soft-deleting the URL, defaulting to `false`.

**Example**:
```json
{
  "id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
  "short_code": "aBcdE1",
  "original_url": "https://www.very-long-and-complex-url.com/with/many/path/segments",
  "owner_id": "mock_user",
  "created_at": "2026-02-11T10:00:00Z",
  "is_deleted": false
}
```

### 2. Click

Represents a single click event recorded for a specific short URL.

- **`id`** (string, UUID): A unique identifier for the click event.
- **`url_id`** (string, UUID): A foreign key linking this click to a specific `URL` entity.
- **`timestamp`** (datetime): The exact time the click occurred.
- **`referrer`** (string, nullable): The referring URL, if available (e.g., `https://t.co/`). If not available, this will be `null` or `"Direct"`.
- **`device_info`** (string): A simplified string representing the device type, derived from the User-Agent header (e.g., "Desktop", "Mobile", "Tablet").

**Example**:
```json
{
  "id": "f0e9d8c7-b6a5-4321-fedc-ba9876543210",
  "url_id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
  "timestamp": "2026-02-11T11:30:15Z",
  "referrer": "https://www.google.com/",
  "device_info": "Desktop"
}
```

## Relationships

- A **URL** can have **many Clicks**.
- A **Click** belongs to exactly **one URL**.

This relationship is a one-to-many mapping from the `URL` entity to the `Click` entity.
