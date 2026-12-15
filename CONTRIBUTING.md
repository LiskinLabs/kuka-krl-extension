# Contributing to KUKA KRL Extension

First off, thank you for considering contributing to this project! It's people like you that make this tool better for the whole robotics community.

## How to Get Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/LiskinLabs/kuka-krl-extension.git
   ```

2. **Install dependencies**:
   Navigate to the `extension` folder and run:
   ```bash
   cd extension
   npm install
   ```

3. **Running the extension**:
   - Open the project in VS Code.
   - Press `F5` to open a new window with the extension loaded.

## Code Standards

- **TypeScript**: We use strict typing. Avoid using `any`.
- **Linting**: Run `npm run lint` before committing. We use ESLint and Prettier.
- **Commit Messages**: Use descriptive commit messages (e.g., `feat: add inlay hints for signals`).
- **Control Center Security Allowlists**: If you add new commands or settings toggles invoked from the Control Center Webview panel, you **must** register them in `ALLOWED_CONTROL_CENTER_COMMANDS` or `ALLOWED_CONTROL_CENTER_SETTINGS` in `extension/client/src/features/controlCenter.ts`. Unlisted entries are rejected by security policy.

## Reporting Bugs

- Check if the bug is already reported in the [Issues](https://github.com/LiskinLabs/kuka-krl-extension/issues) section.
- Provide a clear description of the problem and steps to reproduce it.
- Attach a sample `.src` or `.dat` file if possible.

## License

By contributing, you agree that your contributions will be licensed under the [LiskinLabs Commercial EULA License](LICENSE).
