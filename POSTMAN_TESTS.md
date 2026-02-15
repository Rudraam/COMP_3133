# Postman Testing Guide

Use these exact JSON payloads to test each validation scenario.

**Endpoint:** `POST http://localhost:8081/users`

## ✅ 1. Valid Record (Success)
This payload matches the schema and validations.
```json
{
  "username": "ValidUser123",
  "email": "user@example.com",
  "website": "https://example.com",
  "phone": "1-123-123-1234",
  "address": {
    "city": "Toronto",
    "zipcode": "12345-1234"
  }
}
```

## ❌ 2. Username < 4 Characters
```json
{
  "username": "Bob",
  "email": "bob@example.com",
  "website": "https://bob.com",
  "phone": "1-123-123-1234",
  "address": {
    "city": "Toronto",
    "zipcode": "12345-1234"
  }
}
```

## ❌ 3. Invalid Email Format
```json
{
  "username": "ValidUser",
  "email": "invalid-email",
  "website": "https://example.com",
  "phone": "1-123-123-1234",
  "address": {
    "city": "Toronto",
    "zipcode": "12345-1234"
  }
}
```

## ❌ 4. City with Numbers
```json
{
  "username": "ValidUser",
  "email": "user@example.com",
  "website": "https://example.com",
  "phone": "1-123-123-1234",
  "address": {
    "city": "Toronto123",
    "zipcode": "12345-1234"
  }
}
```

## ❌ 5. Wrong Website URL
```json
{
  "username": "ValidUser",
  "email": "user@example.com",
  "website": "ftp://example.com",
  "phone": "1-123-123-1234",
  "address": {
    "city": "Toronto",
    "zipcode": "12345-1234"
  }
}
```

## ❌ 6. Wrong Zip Code Format
```json
{
  "username": "ValidUser",
  "email": "user@example.com",
  "website": "https://example.com",
  "phone": "1-123-123-1234",
  "address": {
    "city": "Toronto",
    "zipcode": "12345"
  }
}
```

## ❌ 7. Wrong Phone Format
```json
{
  "username": "ValidUser",
  "email": "user@example.com",
  "website": "https://example.com",
  "phone": "999-999-9999",
  "address": {
    "city": "Toronto",
    "zipcode": "12345-1234"
  }
}
```

## ❌ 8. Missing Required Fields (e.g., Missing Email)
```json
{
  "username": "ValidUser",
  "website": "https://example.com",
  "phone": "1-123-123-1234",
  "address": {
    "city": "Toronto",
    "zipcode": "12345-1234"
  }
}
```
