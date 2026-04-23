# AS Monorepo

## Getting started

Run following commands to start using the repo.

```bash
nvm use
yarn install
```

## Environment variables

We use [env.yml](./env.yml) file to track all the environment variables used by all the apps, libs or packages in this workspace/monorepo.

> Remember to update the env.yml file whenever you add an environment variable to any app, lib or package.

### Define environment variables

1. Run command: `yarn nx g @eumentis/nx-plugin:env-files` to generate `.env` files for all apps, libs and packages.
2. Set the values for all environment variables present in the `.env` file of app that you are working on.

## Apps and Libs

All the apps and libs in this monorepo are documented in [APPS-LIBS.md](/DOCS/APPS-LIBS.md).

Please refer to it for app/lib specific documentation.
