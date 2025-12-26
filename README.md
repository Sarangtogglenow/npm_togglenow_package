# togglenow_configurations_package

Shared development configurations for **Prettier**, **ESLint**, and **TypeScript**. This package ensures consistency across all ToggleNow projects by providing a centralized source of truth for code style and quality rules.

## Installation & Setup

### Automated Setup (Recommended)

Run the following command in your project root to automatically install dependencies and create configuration files:

```bash
npx togglenow_configurations_package
# OR (if installed locally)
npm exec togglenow-setup
```

This command will:
1.  Install necessary dev dependencies: `typescript`, `eslint`, `prettier`, and plugins.
2.  Create `tsconfig.json`, `eslint.config.js`, and `prettier.config.js` with the correct extensions.

### Manual Setup

If you prefer to set up manually, follow these steps:

1.  **Install Dependencies:**

    ```bash
    npm install --save-dev togglenow_configurations_package prettier eslint typescript eslint-config-prettier @typescript-eslint/parser @typescript-eslint/eslint-plugin globals
    ```

2.  **Prettier Configuration:**
    Create a `prettier.config.js`:
    ```javascript
    module.exports = require('togglenow_configurations_package').prettier;
    ```

3.  **ESLint Configuration:**
    Create `eslint.config.js`:
    ```javascript
    const config = require('togglenow_configurations_package').eslint;

    module.exports = [
        // Spread if array, or generic object
        ...(Array.isArray(config) ? config : [config]),
    ];
    ```

4.  **TypeScript Configuration:**
    Create `tsconfig.json`:
    ```json
    {
      "extends": "togglenow_configurations_package/tsconfig.json",
      "compilerOptions": {
        "outDir": "./dist"
      },
      "include": ["src/**/*"]
    }
    ```

## Recommended Extensions (VS Code)

To get the most out of this configuration package, we recommend installing the following VS Code extensions:

-   **Prettier - Code formatter** (`esbenp.prettier-vscode`)
-   **ESLint** (`dbaeumer.vscode-eslint`)

## What's Included?

- **Prettier**: Single quotes, no semicolons (overrideable), trailing commas.
- **ESLint**: Standard recommended TypeScript rules.
- **TypeScript**: Strict mode enabled, ES2020 target.

## License

MIT
