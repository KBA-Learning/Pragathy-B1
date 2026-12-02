# HTTP Status Codes and Their Uses

## 1. What are HTTP Status Codes?

HTTP Status Codes are three-digit numbers returned by the server to indicate the result of a client's request.

Whenever a frontend application or Postman sends a request to the backend, the server responds with a status code along with the response data.

For example:
- 200 – Request successful.
- 201 – Resource successfully created.
- 400 – Bad request.
- 404 – Resource not found.
- 500 – Internal server error.

## 2. Categories of HTTP Status Codes

HTTP Status Codes are divided into five categories.

| Category | Range | Meaning |
|---|---|---|
| 1xx | 100–199 | Informational responses |
| 2xx | 200–299 | Successful responses |
| 3xx | 300–399 | Redirection |
| 4xx | 400–499 | Client errors |
| 5xx | 500–599 | Server errors |

## 3. Commonly Used HTTP Status Codes

### 2xx – Success Codes

| Status Code | Name | Usage |
|---|---|---|
| 200 | OK | Request completed successfully |
| 201 | Created | A new resource has been created |


### 3xx – Redirection Codes

| Status Code | Name | Usage |
|---|---|---|
| 301 | Moved Permanently | Resource has permanently moved to another URL |
| 302 | Found | Resource is temporarily available at another URL |
| 304 | Not Modified | Cached resource has not changed |

### 4xx – Client Error Codes

| Status Code | Name | Usage |
|---|---|---|
| 400 | Bad Request | Invalid or incomplete request |
| 401 | Unauthorized | Authentication is required or has failed |
| 403 | Forbidden | Client does not have permission to access the resource |
| 404 | Not Found | Requested resource does not exist |
| 405 | Method Not Allowed | HTTP method is not supported for the resource |
| 429 | Too Many Requests | Too many requests sent within a given time |

### 5xx – Server Error Codes

| Status Code | Name | Usage |
|---|---|---|
| 500 | Internal Server Error | Unexpected error occurred on the server |
| 501 | Not Implemented | Server does not support the requested functionality |
| 502 | Bad Gateway | Server received an invalid response from an upstream server |
| 503 | Service Unavailable | Server is temporarily unavailable |
| 504 | Gateway Timeout | Upstream server did not respond in time |

## 4. Using HTTP Status Codes in Express.js

Express provides the `res.status()` method to set the HTTP status code.

Examples:

### Successful Request

```javascript
res.status(200).json({
    msg: "Login successful"
});
```

### Resource Created

```javascript
res.status(201).json({
    msg: "User successfully created"
});
```

### Invalid Input

```javascript
res.status(400).json({
    msg: "Please enter all required details"
});
```

### User Not Found

```javascript
res.status(404).json({
    msg: "User not found"
});
```

### Server Error

```javascript
res.status(500).json({
    msg: "Something went wrong"
});
```

## 5. HTTP Status Codes in Signup and Login APIs

| Scenario | Recommended Status Code |
|---|---|
| Signup successful | 201 |
| Login successful | 200 |
| Missing input fields | 400 |
| Username already exists | 409 |
| User not found during login | 401 |
| Incorrect password | 401 |
| Server-side error | 500 |




