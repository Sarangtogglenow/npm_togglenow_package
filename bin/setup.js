#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const projectRoot = process.cwd();

console.log('Starting ToggleNow project setup...');

// Helper to install dependencies
const installDependencies = () => {
    const devDeps = [
        'typescript',
        'eslint',
        'prettier',
        'eslint-config-prettier',
        '@typescript-eslint/parser',
        '@typescript-eslint/eslint-plugin'
    ];

    console.log('Installing dev dependencies...');
    try {
        execSync(`npm install --save-dev ${devDeps.join(' ')}`, { stdio: 'inherit' });
        console.log('Dependencies installed successfully.');
    } catch (error) {
        console.error('Error installing dependencies:', error.message);
        // Continue? Usually failing install is fatal.
        process.exit(1);
    }
};

// Helper to create config files
const createConfigFiles = () => {
    // 1. Prettier
    const prettierPath = path.join(projectRoot, 'prettier.config.js');
    if (!fs.existsSync(prettierPath)) {
        const content = `module.exports = require('togglenow_configurations_package').prettier;\n`;
        fs.writeFileSync(prettierPath, content);
        console.log('Created prettier.config.js');
    } else {
        console.log('prettier.config.js already exists. Skipping.');
    }

    // 2. TypeScript
    const tsconfigPath = path.join(projectRoot, 'tsconfig.json');
    if (!fs.existsSync(tsconfigPath)) {
        const content = JSON.stringify({
            extends: "togglenow_configurations_package/tsconfig.json",
            compilerOptions: {
                outDir: "./dist"
            },
            include: ["src/**/*"]
        }, null, 2);
        fs.writeFileSync(tsconfigPath, content);
        console.log('Created tsconfig.json');
    } else {
        console.log('tsconfig.json already exists. Skipping.');
    }

    // 3. ESLint
    // Assuming Flat Config (Eslint 9+)
    const eslintPath = path.join(projectRoot, 'eslint.config.js');
    if (!fs.existsSync(eslintPath)) {
        // We wrap the exported config in an array if it isn't one, assuming the package exports an object or array.
        // If the package export is legacy object, this might fail in strict Flat Config without compatibility utility,
        // but this is the integration code.
        const content = `const config = require('togglenow_configurations_package').eslint;

module.exports = [
    // Spread if array, or generic object
    ...(Array.isArray(config) ? config : [config]),
];
`;
        fs.writeFileSync(eslintPath, content);
        console.log('Created eslint.config.js');
    } else {
        console.log('eslint.config.js already exists. Skipping.');
    }
};

try {
    installDependencies();
    createConfigFiles();
    console.log('Setup verification complete! Happy coding!');
} catch (error) {
    console.error('Setup failed:', error);
    process.exit(1);
}
