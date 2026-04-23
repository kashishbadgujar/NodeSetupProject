# Sequelize Setup & Commands Guide

Sequelize CLI commands for:

* Model generation
* Migration generation
* Seeder generation

---

## Project Setup

Run all commands from project directory:

```shell
cd apps/project-management
```
---

## 1. Generate Model + Migration

```shell
yarn sequelize-cli model:generate \
--name <ModelName> \
--attributes <field1>:<type>,<field2>:<type>
```
---

## 2. Generate Migration (Separate)

```shell
yarn sequelize-cli migration:generate --name <migration-name>
```
---

## 3. Generate Seeder

```bash
yarn sequelize-cli seed:generate --name <seed-name>
```
---

## 4. Run Migrations

```shell
yarn sequelize-cli db:migrate
```

---

## 5. Undo Last Migration

```shell
yarn sequelize-cli db:migrate:undo
```

---

## 6. Undo All Migrations

```shell
yarn sequelize-cli db:migrate:undo:all
```

---

## 7. Run Seeders

```shell
yarn sequelize-cli db:seed:all
```

---

## 8. Undo Last Seeder

```shell
yarn sequelize-cli db:seed:undo
```

---

## 9. Undo All Seeders

```shell
yarn sequelize-cli db:seed:undo:all
```

---

## Reset Database

```shell
yarn sequelize-cli db:migrate:undo:all
yarn sequelize-cli db:seed:undo:all
yarn sequelize-cli db:migrate
yarn sequelize-cli db:seed:all
```

---

## Prerequisite

* Ensure PostgreSQL is running
* Check your config file:

  * `config.js` OR `config.cjs`
* Default environment used: `development`
* Make sure DB connection is successful before running commands

---

## Folder Structure (Reference)

```
project-management/src
│
├── models/
├── migrations/
├── seeders/
├── config/
│   └── config.cjs
│
└── package.json
```

---

## Quick Workflow

1. Generate model → creates migration
2. Run migration → creates table blocks
3. Run seeder → Added seed data
4. Undo if needed

---

## Local development 

### Start postgres 

Refer [README.md](/apps/backend/README.md)
```shell
yarn nx run backend:start:local
```
### Sequelize setup (If not done already) 

Refer [README.md](/apps/project-management/DOCS/SEQUELIZE-SETUP.md) 

### Start the development server
```shell
yarn nx run project-management:serve
```
