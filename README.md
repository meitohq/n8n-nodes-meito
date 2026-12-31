<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://meito.dev/brand/meito-logo-on-dark.svg">
  <img src="https://meito.dev/brand/meito-logo.svg" alt="Meito" height="40">
</picture>

# Meito node for n8n

An [n8n](https://n8n.io) community node for the [Meito API](https://meito.dev/docs): one API to
read catalogs and change listings across Shopify, WooCommerce, PrestaShop, eBay, Etsy and more,
with a preview before every write and an undo after it.

Every operation is generated from the API's
[OpenAPI document](https://api.meito.dev/v1/openapi.json), so the node always matches the API it
was released with. It has no dependencies of its own, and it works as a tool for n8n's AI Agent.

## Install

In n8n: **Settings**, **Community Nodes**, **Install**, then enter `@meitohq/n8n-nodes-meito`.
See n8n's [community nodes guide](https://docs.n8n.io/integrations/community-nodes/installation/)
for self-hosted installs. Until n8n has verified the node, n8n 3 answers that the package is not
vetted for installation: start n8n with `N8N_UNVERIFIED_PACKAGES_ENABLED=true`, then install it
again.

## Credentials

Create a key on the [Meito dashboard](https://meito.dev/dashboard), then add a **Meito API**
credential in n8n with it. Keys starting `mk_test_` reach the sandbox's fake stores, so you can
build a workflow without touching a real store; keys starting `mk_live_` reach your connected
stores. n8n checks the key by listing its stores.

## Operations

Pick a **Resource** (a section of the [API reference](https://meito.dev/docs/api)) and an
**Operation** (one endpoint):

- **Stores**: list stores, list connections, list a store's listing settings
- **Connect Links**: create and read links your clients connect their own store with
- **Catalog**: list products, export a catalog feed (Meta, TikTok, Pinterest, Google)
- **Matching**: propose, confirm, list and unlink matches across stores
- **Changes**: find categories and their attributes, preview, apply and undo changes, list them
- **Jobs**: read a bulk change's progress

Required fields are shown on the node; optional ones are under **Additional Fields**. Fields the
API takes as lists of objects, such as a change's items, take JSON. Lists have **Return All** and
**Limit**, and output one item per entry.

## Changes are previewed first

Every write to a store is a change: **Preview a Change** reads the live store and returns what
would change, **Apply a Change** writes it, and **Preview an Undo** prepares its reversal. A price
drop of more than 30% needs **Confirm Large Price Drops**. Each change has a `url`, its page on the
Meito dashboard, to share with whoever should review it.

## Retries never repeat a write

Every write sends an Idempotency-Key. Without one under **Options**, the node derives it from the
execution, the node, the item and the request, so turning on n8n's **Retry On Fail** replays the
first answer instead of writing twice. A refused call fails the item with Meito's error code,
message and hint; with **Continue On Fail** the item carries the error body (`error.code`,
`error.retryable`, …) so the workflow can branch on it.

## Links

- [Using Meito from n8n](https://meito.dev/docs/n8n)
- [API reference](https://meito.dev/docs/api)
- [Node.js SDK](https://www.npmjs.com/package/@meitohq/node) and
  [CLI](https://www.npmjs.com/package/@meitohq/cli)

This repository is generated from Meito's private monorepo by each release, so pull requests here
are not merged; write to pere@meito.dev or open an issue instead.

## License

MIT
