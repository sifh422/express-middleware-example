# Express Middleware Example

A simple Express.js application demonstrating middleware implementation for logging and Bearer token authentication.

## Features

- **Logger Middleware**: Logs HTTP method, URL, and timestamp for every request
- **Auth Middleware**: Secures routes with Bearer token authentication
- **Routes**:
  - `/public`: Accessible by anyone
  - `/protected`: Requires valid Bearer token

## Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/express-middleware-example.git

# Navigate to project directory
cd express-middleware-example

# Install dependencies
npm install
```

## Usage

Start the server:

```bash
node index.js
```

The server will start on port 3000 (or the port specified in the PORT environment variable).

## Testing the API

### Public Endpoint

```bash
curl -i http://localhost:3000/public
```

### Protected Endpoint

Without token (will be denied):
```bash
curl -i http://localhost:3000/protected
```

With invalid token (will be denied):
```bash
curl -i -H "Authorization: Bearer wrongtoken" http://localhost:3000/protected
```

With valid token (will be granted access):
```bash
curl -i -H "Authorization: Bearer mysecrettoken" http://localhost:3000/protected
```

## License

MIT