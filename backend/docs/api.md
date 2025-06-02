# GrandPrix Vault API Documentation

## Base URL

- Development: `http://localhost:3000`
- Production: `https://grandprix-backend.fly.dev`

## Authentication

Currently, the API does not require authentication for accessing endpoints.

## Rate Limiting

The API implements rate limiting to prevent abuse. The current limits are:

- 100 requests per 15 minutes per IP address

## Endpoints

### Races

#### Get Race Winners by Year

```http
GET /api/races/{year}/winners
```

Returns all race winners for a specific year.

**Path Parameters:**

- `year` (required): The year to get race winners for (e.g., "2023")

**Response:**

```json
{
  "success": true,
  "data": {
    "year": 2023,
    "winners": [
      {
        "driverId": "max_verstappen",
        "driverName": "Max Verstappen",
        "constructorId": "red_bull",
        "constructorName": "Red Bull Racing",
        "raceName": "Bahrain Grand Prix",
        "raceDate": "2023-03-05",
        "position": 1,
        "points": 25,
        "circuit": {
          "id": "bahrain",
          "name": "Bahrain International Circuit",
          "country": "Bahrain",
          "city": "Sakhir",
          "latitude": 26.0325,
          "longitude": 50.5106
        }
      }
      // ... more races
    ]
  }
}
```

**Error Responses:**

- `400 Bad Request`: Invalid year parameter
- `404 Not Found`: No race winners found for the specified year
- `500 Internal Server Error`: Server error

### Seasons

#### Get Season Data

```http
GET /api/seasons/{year}
```

Returns detailed information about a specific F1 season.

**Path Parameters:**

- `year` (required): The year of the season (e.g., "2023")

**Response:**

```json
{
  "success": true,
  "data": {
    "year": 2023,
    "totalRaces": 22,
    "championship": {
      "driver": {
        "id": "max_verstappen",
        "name": "Max Verstappen",
        "points": 575,
        "wins": 19,
        "podiums": 21
      },
      "constructor": {
        "id": "red_bull",
        "name": "Red Bull Racing",
        "points": 860,
        "wins": 21
      }
    },
    "races": [
      {
        "id": "2023-1",
        "name": "Bahrain Grand Prix",
        "date": "2023-03-05",
        "circuit": {
          "id": "bahrain",
          "name": "Bahrain International Circuit",
          "country": "Bahrain"
        },
        "winner": {
          "driverId": "max_verstappen",
          "driverName": "Max Verstappen",
          "constructorId": "red_bull",
          "constructorName": "Red Bull Racing"
        }
      }
      // ... more races
    ]
  }
}
```

**Error Responses:**

- `400 Bad Request`: Invalid year parameter
- `404 Not Found`: Season not found
- `500 Internal Server Error`: Server error

## Health Check

```http
GET /health
```

Returns the health status of the API and its dependencies.

**Response:**

```json
{
  "server": {
    "status": "healthy",
    "message": "Server is running",
    "timestamp": "2024-03-14T12:00:00.000Z"
  },
  "redis": {
    "status": "healthy",
    "message": "Redis connection is healthy",
    "timestamp": "2024-03-14T12:00:00.000Z"
  },
  "database": {
    "status": "healthy",
    "message": "Database connection is healthy",
    "timestamp": "2024-03-14T12:00:00.000Z"
  },
  "ergastApi": {
    "status": "healthy",
    "message": "Ergast API is accessible",
    "timestamp": "2024-03-14T12:00:00.000Z"
  },
  "overall": "healthy"
}
```

## Error Handling

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error message",
  "statusCode": 400,
  "errors": ["Detailed error message"]
}
```

## Data Models

### Race Result

```json
{
  "id": "2023-1-1",
  "raceId": "2023-1",
  "driverId": "max_verstappen",
  "teamId": "red_bull",
  "position": 1,
  "points": 25,
  "grid": 1,
  "status": "Finished",
  "fastestLap": true,
  "fastestLapTime": "1:30.275",
  "fastestLapRank": 1
}
```

### Circuit

```json
{
  "id": "bahrain",
  "name": "Bahrain International Circuit",
  "country": "Bahrain",
  "city": "Sakhir",
  "latitude": 26.0325,
  "longitude": 50.5106
}
```

### Driver

```json
{
  "id": "max_verstappen",
  "givenName": "Max",
  "familyName": "Verstappen",
  "code": "VER",
  "nationality": "Dutch"
}
```

### Team

```json
{
  "id": "red_bull",
  "name": "Red Bull Racing",
  "nationality": "Austrian"
}
```

## Rate Limits

The API implements rate limiting to prevent abuse. The current limits are:

- 100 requests per 15 minutes per IP address

When rate limit is exceeded, the API returns:

- Status Code: 429 Too Many Requests
- Headers:
  - `X-RateLimit-Limit`: Maximum requests allowed
  - `X-RateLimit-Remaining`: Remaining requests
  - `X-RateLimit-Reset`: Time when the rate limit resets

## Caching

The API implements caching for frequently accessed data:

- Race results are cached for 1 hour
- Season data is cached for 24 hours
- Driver and team information is cached for 7 days

Cache headers are included in responses:

- `Cache-Control`: Specifies caching behavior
- `ETag`: For cache validation
- `Last-Modified`: Timestamp of last data update
