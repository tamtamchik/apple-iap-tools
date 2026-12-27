# Prepare a release

The private workspace contains seven npm packages. The package metadata uses the planned GitHub name `tamtamchik/app-store-server-tools`. These steps require a separate release decision.

## Prepare the repository

1. Check that the destination name is available on GitHub.
2. Record the current Pages configuration and the source of the generated documentation.
3. Review the [GitHub redirect rules](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository). The old project site URL does not redirect automatically.
4. Rename the GitHub repository to `app-store-server-tools`.
5. Update the remote with `git remote set-url origin https://github.com/tamtamchik/app-store-server-tools.git`.
6. Check the remote with `git remote -v`.
7. Update the project site links and verify the deployed Pages URL.

## Verify the packages

1. Check ownership and available versions for each scoped package in npm.
2. Choose the release versions. Keep the internal dependency versions equal to the corresponding workspace versions.
3. Update the lockfile with `npm install --package-lock-only --ignore-scripts`.
4. Run `npm ci`.
5. Run `npm run check:apple`. Review changes to Apple fields, values, methods and release dates.
6. Run `npm run lint` and `npm run check:types`. The second command also builds the packages.
7. Run `npm run coverage` and `npm run test:packages`. Check the test results and both module formats.
8. Run `npm run docs` and inspect the generated reference.
9. Review the file list from `npm pack --workspaces --dry-run --ignore-scripts`.

## Documentation dependencies

TypeDoc finds `packages/*/src/index.ts` through the `typedoc` export condition in the private workspace.
The workspace overrides TypeDoc's dependency on `minimatch` 10. TypeDoc 0.28.20 calls `matchOne` for explicit entry points, but `minimatch` 11 removed that method.
When you upgrade TypeDoc, check whether it still needs the override. Run `npm audit` and `npm run docs` to verify the change.

## Release order

Publish only the selected workspace. Use a prerelease tag such as `beta` for prereleases. Check the tag and the package version after each publication.

| Order | Workspace | Local dependencies |
| --- | --- | --- |
| 1 | `packages/types` | None |
| 2 | `packages/core` | None |
| 3 | `packages/api`, `packages/notifications`, `packages/retention` | Core and types |
| 4 | `packages/tools` | Core, types and all three services |
| 5 | `packages/compat` | Tools |

Keep the previous `latest` tag on `@tamtamchik/apple-iap-tools` until the compatibility package passes the migration checks. The version 2 client requires Node.js 22.10 or later. A published version does not change packages that users already installed.

Test the released packages in an empty project before you promote any release. Check both module formats and the TypeScript declarations. Verify a sandbox TEST notification before you change production settings.
