# Contributing

Contributions are welcome through GitHub issues and pull requests.

## Development

1. Use Node.js 20 or newer.
2. Run `npm ci`.
3. Create a focused branch and include tests for behavioral changes.
4. Run `npm run check` before opening a pull request.

Keep Voxel Core independent from React, application catalogs, stores, and API
clients. Public API changes must remain compatible or be released with an
appropriate semantic-version change.
