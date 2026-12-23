// Generated from the Meito OpenAPI document by @meitohq/contracts (src/sdk/n8n.ts).
// Do not edit: run `pnpm run contract:generate` in the Meito repository instead.
import type { MeitoOperation, MeitoResource } from "./spec.js";

/** The API these operations were generated from: Meito API 0.1.0. */
export const API_VERSION = "0.1.0";

/** The node's resources: the API reference's tags, in its order. */
export const RESOURCES: readonly MeitoResource[] = [
  {
    "value": "stores",
    "name": "Stores"
  },
  {
    "value": "connectLinks",
    "name": "Connect Links"
  },
  {
    "value": "catalog",
    "name": "Catalog"
  },
  {
    "value": "matching",
    "name": "Matching"
  },
  {
    "value": "changes",
    "name": "Changes"
  },
  {
    "value": "jobs",
    "name": "Jobs"
  }
];

/** Every operation, one per API operation, in the API reference's order. */
export const OPERATIONS: readonly MeitoOperation[] = [
  {
    "resource": "stores",
    "operation": "storesList",
    "operationId": "stores.list",
    "name": "List Stores",
    "action": "List stores",
    "description": "A test key lists the sandbox's fake stores. A live key lists the workspace's connected stores that currently work; see GET /v1/connections for every connection and its status. client_ref keeps only one client's stores.",
    "httpMethod": "GET",
    "path": "/v1/stores",
    "paramsIn": "query",
    "paginated": false,
    "splitsData": true,
    "destructive": null,
    "fields": [
      {
        "name": "clientRef",
        "field": "client_ref",
        "displayName": "Client Reference",
        "type": "string",
        "required": false,
        "description": "Only the stores of this client: the client_ref given when creating their connect link."
      }
    ]
  },
  {
    "resource": "stores",
    "operation": "connectionsList",
    "operationId": "connections.list",
    "name": "List Connections",
    "action": "List connections",
    "description": "A live key lists the stores connected to the workspace, with their status and catalog import. A test key lists the sandbox's fake stores, always connected. client_ref keeps only one client's stores. Connect your own Shopify, PrestaShop or WooCommerce store from the dashboard, or a client's with POST /v1/connect-links.",
    "httpMethod": "GET",
    "path": "/v1/connections",
    "paramsIn": "query",
    "paginated": false,
    "splitsData": true,
    "destructive": null,
    "fields": [
      {
        "name": "clientRef",
        "field": "client_ref",
        "displayName": "Client Reference",
        "type": "string",
        "required": false,
        "description": "Only the stores of this client: the client_ref given when creating their connect link."
      }
    ]
  },
  {
    "resource": "connectLinks",
    "operation": "connectCreate",
    "operationId": "connect.create",
    "name": "Create a Connect Link",
    "action": "Create a connect link",
    "description": "Creates a link with which one of your clients connects their own store, without a Meito account. They see who is asking, pick a platform, approve Meito there and come back to your return_url; the store then appears in GET /v1/stores with your client_ref. The link connects one store, once, and never touches another client's stores. A test key's link opens a simulated approval and gives the client a fake store of their own.",
    "httpMethod": "POST",
    "path": "/v1/connect-links",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": false,
    "destructive": false,
    "fields": [
      {
        "name": "clientRef",
        "field": "client_ref",
        "displayName": "Client Reference",
        "type": "string",
        "required": true,
        "description": "Your own ID for this client: up to 128 letters, digits, and _ . : -. Every store they connect carries it. Do not use a name or an email address."
      },
      {
        "name": "returnUrl",
        "field": "return_url",
        "displayName": "Return URL",
        "type": "string",
        "required": true,
        "description": "Where the client's browser goes when they finish: https://, or http://localhost while you develop. Meito adds meito_result, meito_link_id and, once connected, meito_store_id to its query."
      },
      {
        "name": "brandName",
        "field": "brand_name",
        "displayName": "Brand Name",
        "type": "string",
        "required": false,
        "description": "Your name as this client knows it, shown on the page instead of the one saved on the dashboard. A live link needs one of the two."
      },
      {
        "name": "brandLogoUrl",
        "field": "brand_logo_url",
        "displayName": "Brand Logo URL",
        "type": "string",
        "required": false,
        "description": "An https:// image shown beside the name, instead of the one saved on the dashboard."
      },
      {
        "name": "expiresInMinutes",
        "field": "expires_in_minutes",
        "displayName": "Expires In Minutes",
        "type": "integer",
        "required": false,
        "description": "How long the link works: 5 to 1440 minutes, 60 by default."
      }
    ]
  },
  {
    "resource": "connectLinks",
    "operation": "connectRead",
    "operationId": "connect.read",
    "name": "Read a Connect Link",
    "action": "Read a connect link",
    "description": "Shows whether the client connected a store and which one. Check it when the client comes back: they can edit the address their browser opens, so do not trust the query parameters alone. Links are kept for 30 days after they expire.",
    "httpMethod": "GET",
    "path": "/v1/connect-links",
    "paramsIn": "query",
    "paginated": false,
    "splitsData": false,
    "destructive": null,
    "fields": [
      {
        "name": "id",
        "field": "id",
        "displayName": "ID",
        "type": "string",
        "required": true,
        "description": "The link's ID, from POST /v1/connect-links."
      }
    ]
  },
  {
    "resource": "catalog",
    "operation": "productsList",
    "operationId": "products.list",
    "name": "List Products",
    "action": "List products",
    "description": "Products from Meito's catalog copy of your stores: title, price, stock, SKU, barcode, the platform's ID and the match linking it to other stores. A live key reads the copy of the workspace's connected stores, filled by an import when a store is linked; a test key reads the sandbox's fake stores.",
    "httpMethod": "GET",
    "path": "/v1/products",
    "paramsIn": "query",
    "paginated": true,
    "pageLimit": 100,
    "splitsData": true,
    "destructive": null,
    "fields": [
      {
        "name": "storeId",
        "field": "store_id",
        "displayName": "Store ID",
        "type": "string",
        "required": false,
        "description": "Only this store's products: a connection ID from GET /v1/connections."
      }
    ]
  },
  {
    "resource": "catalog",
    "operation": "feedsRead",
    "operationId": "feeds.read",
    "name": "Export a Catalog Feed",
    "action": "Export a catalog feed",
    "description": "One store's products as a catalog feed for Meta, TikTok or Pinterest, ready to upload in the channel's catalog manager. Columns: id (sku_id for TikTok), title, description, availability (in stock or out of stock), condition (always new), price (19.99 EUR), link, image_link, brand, item_group_id (the product a variant belongs to), gtin (the barcode, when it is all digits) and product_type (the merchant's own category, levels joined with ' > '). Built from Meito's catalog copy as of the store's last import, which Meito refreshes daily: a description falls back to the title and a brand to the store's name, and a product shoppers cannot see, or without an image or a price, is left out and listed in skipped. Shopify, WooCommerce and PrestaShop stores only: eBay and Etsy listings cannot be exported (their API terms), and Google Shopping is not a channel.",
    "httpMethod": "GET",
    "path": "/v1/feeds",
    "paramsIn": "query",
    "paginated": false,
    "splitsData": false,
    "destructive": null,
    "fields": [
      {
        "name": "storeId",
        "field": "store_id",
        "displayName": "Store ID",
        "type": "string",
        "required": true,
        "description": "The store to export: a connection ID from GET /v1/connections (Shopify, WooCommerce or PrestaShop), or a sandbox store with a test key."
      },
      {
        "name": "channel",
        "field": "channel",
        "displayName": "Channel",
        "type": "string",
        "required": true,
        "description": "meta (Facebook and Instagram catalogs), tiktok (TikTok Ads catalogs, not TikTok Shop) or pinterest (Pinterest catalogs).",
        "values": [
          "meta",
          "tiktok",
          "pinterest"
        ]
      },
      {
        "name": "cursor",
        "field": "cursor",
        "displayName": "Cursor",
        "type": "string",
        "required": false,
        "description": "next_cursor from the previous page."
      },
      {
        "name": "limit",
        "field": "limit",
        "displayName": "Limit",
        "type": "integer",
        "required": false,
        "description": "Products per page, 1 to 200; 100 by default."
      }
    ]
  },
  {
    "resource": "matching",
    "operation": "matchesProposals",
    "operationId": "matches.proposals",
    "name": "Propose Matches",
    "action": "Propose matches",
    "description": "Products that look like the same product in different stores, among those not yet matched: first by SKU, then by barcode, then by similar titles, so products without a SKU (common on Etsy) are still found. Meito never links them by itself: confirm a proposal by sending its confirm entry to POST /v1/matches. An ambiguous proposal has more than one product in a store; choose one per store first.",
    "httpMethod": "GET",
    "path": "/v1/matches/proposals",
    "paramsIn": "query",
    "paginated": true,
    "pageLimit": 100,
    "splitsData": true,
    "destructive": null,
    "fields": [
      {
        "name": "storeId",
        "field": "store_id",
        "displayName": "Store ID",
        "type": "string",
        "required": false,
        "description": "Only proposals involving this store: a connection ID from GET /v1/connections."
      }
    ]
  },
  {
    "resource": "matching",
    "operation": "matchesConfirm",
    "operationId": "matches.confirm",
    "name": "Confirm Matches",
    "action": "Confirm matches",
    "description": "Link the same product across stores, one product per store: a new match, or more stores for an existing one (match_id). Confirm many at once; all are saved or none. Confirming products that are already matched together changes nothing and returns their match.",
    "httpMethod": "POST",
    "path": "/v1/matches",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": true,
    "destructive": false,
    "fields": [
      {
        "name": "matches",
        "field": "matches",
        "displayName": "Matches",
        "type": "json",
        "required": true,
        "description": "Each entry links one product across stores. All are saved together, or none.",
        "json": "array"
      }
    ]
  },
  {
    "resource": "matching",
    "operation": "matchesList",
    "operationId": "matches.list",
    "name": "List Matches",
    "action": "List matches",
    "description": "Confirmed matches: each product with its listing in every store it is matched in, and the stores where it is not listed yet.",
    "httpMethod": "GET",
    "path": "/v1/matches",
    "paramsIn": "query",
    "paginated": true,
    "pageLimit": 100,
    "splitsData": true,
    "destructive": null,
    "fields": [
      {
        "name": "productId",
        "field": "product_id",
        "displayName": "Product ID",
        "type": "string",
        "required": false,
        "description": "Only the match this product belongs to."
      }
    ]
  },
  {
    "resource": "matching",
    "operation": "matchesUnlink",
    "operationId": "matches.unlink",
    "name": "Unlink Products",
    "action": "Unlink products",
    "description": "Take products out of their matches, for a match that was wrong. A match left with a single product ends. Products in no match are reported and left alone.",
    "httpMethod": "POST",
    "path": "/v1/matches/unlink",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": false,
    "destructive": true,
    "fields": [
      {
        "name": "productIds",
        "field": "product_ids",
        "displayName": "Product IDs",
        "type": "string-list",
        "required": true,
        "description": "Products to take out of their matches. A match left with one product ends."
      }
    ]
  },
  {
    "resource": "stores",
    "operation": "storesSettings",
    "operationId": "stores.settings",
    "name": "List a Store's Listing Settings",
    "action": "List a store's listing settings",
    "description": "The settings a new listing takes from the store: eBay business policies (shipping, payment, return) and locations; Etsy shipping profiles, processing profiles and return policies; TikTok Shop warehouses, manufacturers and responsible persons. A create that names none of a kind uses the one marked default; when a store has several and none is default, the create must name one. Empty for Shopify, WooCommerce, PrestaShop and Amazon.",
    "httpMethod": "GET",
    "path": "/v1/stores/settings",
    "paramsIn": "query",
    "paginated": false,
    "splitsData": true,
    "destructive": null,
    "fields": [
      {
        "name": "storeId",
        "field": "store_id",
        "displayName": "Store ID",
        "type": "string",
        "required": true,
        "description": "The store to list on: an id from GET /v1/stores."
      }
    ]
  },
  {
    "resource": "changes",
    "operation": "categoriesSearch",
    "operationId": "categories.search",
    "name": "Find a Category",
    "action": "Find a category",
    "description": "Categories of an eBay, Etsy, Amazon or TikTok Shop store that fit an item, for a create item's category_id. eBay and Amazon (whose categories are product types) suggest them from the words; on Etsy and TikTok Shop Meito matches the words against the platform's seller categories. Then read the category's attributes with GET /v1/categories/attributes. Shopify, WooCommerce and PrestaShop creates take no category (422).",
    "httpMethod": "GET",
    "path": "/v1/categories",
    "paramsIn": "query",
    "paginated": false,
    "splitsData": true,
    "destructive": null,
    "fields": [
      {
        "name": "storeId",
        "field": "store_id",
        "displayName": "Store ID",
        "type": "string",
        "required": true,
        "description": "The store to list on: an id from GET /v1/stores."
      },
      {
        "name": "q",
        "field": "q",
        "displayName": "Search Text",
        "type": "string",
        "required": true,
        "description": "What the item is, in a few words, such as leather hiking boots."
      }
    ]
  },
  {
    "resource": "changes",
    "operation": "categoriesAttributes",
    "operationId": "categories.attributes",
    "name": "Read a Category's Attributes",
    "action": "Read a category's attributes",
    "description": "What a listing in this category needs: its attributes (eBay item specifics, Etsy properties, Amazon product type attributes, TikTok Shop product attributes), required ones first, with the values they allow, and on eBay the conditions it allows. Send them in a create item's attributes and ebay.condition_id.",
    "httpMethod": "GET",
    "path": "/v1/categories/attributes",
    "paramsIn": "query",
    "paginated": false,
    "splitsData": false,
    "destructive": null,
    "fields": [
      {
        "name": "storeId",
        "field": "store_id",
        "displayName": "Store ID",
        "type": "string",
        "required": true,
        "description": "The store to list on: an id from GET /v1/stores."
      },
      {
        "name": "categoryId",
        "field": "category_id",
        "displayName": "Category ID",
        "type": "string",
        "required": true,
        "description": "A category id from GET /v1/categories."
      }
    ]
  },
  {
    "resource": "changes",
    "operation": "changesPreview",
    "operationId": "changes.preview",
    "name": "Preview a Change",
    "action": "Preview a change",
    "description": "Every write to a store starts here. Meito reads the listings from the live store and returns the change unapplied: each item's values before and after, warnings, and whether a price drop of more than 30% needs confirming. Nothing is written until POST /v1/changes/apply. Show the preview to the user before applying it, or give them its url, where they can apply it themselves. A test key changes the sandbox; a live key changes a connected Shopify, WooCommerce, PrestaShop (8.0 or later), eBay, Etsy, Amazon or TikTok Shop store. A create on eBay, Etsy, Amazon or TikTok Shop also needs a category (GET /v1/categories), the category's required attributes (GET /v1/categories/attributes), at least one photo and, on eBay, a condition, on Etsy who and when made, on TikTok Shop the package weight; an Amazon create that names an asin needs none of these. from_product_id copies photos and description from a product in another store, and the store's settings (GET /v1/stores/settings) are filled in when the store has one of a kind. The preview checks all of it with the store and lists every problem at once, and its listing shows what will be created.",
    "httpMethod": "POST",
    "path": "/v1/changes",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": false,
    "destructive": false,
    "fields": [
      {
        "name": "storeId",
        "field": "store_id",
        "displayName": "Store ID",
        "type": "string",
        "required": true,
        "description": "The store to change: an id from GET /v1/stores."
      },
      {
        "name": "items",
        "field": "items",
        "displayName": "Items",
        "type": "json",
        "required": true,
        "description": "1 to 250 items, at most 50 of them create. update changes a product's title, price or stock; create adds a new product and listing (on Shopify it is published to the Online Store, and a not_published warning says when the store cannot publish it); end ends a product's listing; relist makes an ended listing active again (a relist_notice warning says when the platform does more: eBay relists as a new listing with a new item number). A change of more than 50 items is applied in the background by a job.",
        "json": "array"
      }
    ]
  },
  {
    "resource": "changes",
    "operation": "changesList",
    "operationId": "changes.list",
    "name": "List Changes",
    "action": "List changes",
    "description": "The workspace's changes for this key's mode, newest first, with each item's result. Pass id for one change.",
    "httpMethod": "GET",
    "path": "/v1/changes",
    "paramsIn": "query",
    "paginated": true,
    "pageLimit": 100,
    "splitsData": true,
    "destructive": null,
    "fields": [
      {
        "name": "id",
        "field": "id",
        "displayName": "ID",
        "type": "string",
        "required": false,
        "description": "Only this change."
      },
      {
        "name": "storeId",
        "field": "store_id",
        "displayName": "Store ID",
        "type": "string",
        "required": false,
        "description": "Only this store."
      }
    ]
  },
  {
    "resource": "changes",
    "operation": "changesApply",
    "operationId": "changes.apply",
    "name": "Apply a Change",
    "action": "Apply a change",
    "description": "Applies a previewed change once the user has confirmed it. Meito reads the listings again first: if the store changed since the preview, nothing is written and the change becomes stale (preview again). A change of up to 50 items is applied in this request and each item's result is returned. A bigger one is applied in the background: the answer is the change with status applying and a job_id, the job starts within 30 minutes (Meito runs background work every 30 minutes) and writes at the store's rate limit, and GET /v1/jobs?id= shows its progress while GET /v1/changes?id= shows each item's result. A store applies one change at a time, so each change reads the store only after the one before it has written: while another change of the store is being applied (in a request, or in the background until its job ends), apply answers a retryable 409 store_busy and the preview stays valid. A change applies once; a retry with the same Idempotency-Key returns the first result. When the platform does not confirm a write, the answer is a retryable 503 change_outcome_unknown: the change keeps its store for a minute, since the platform may still run the write, then apply the same change again and Meito finishes it from what the store holds.",
    "httpMethod": "POST",
    "path": "/v1/changes/apply",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": false,
    "destructive": true,
    "fields": [
      {
        "name": "changeId",
        "field": "change_id",
        "displayName": "Change ID",
        "type": "string",
        "required": true,
        "description": "The previewed change to apply."
      },
      {
        "name": "confirmLargePriceDrops",
        "field": "confirm_large_price_drops",
        "displayName": "Confirm Large Price Drops",
        "type": "boolean",
        "required": false,
        "description": "Send true only after the user agreed to the price drops of more than 30% the preview shows."
      }
    ]
  },
  {
    "resource": "changes",
    "operation": "changesUndo",
    "operationId": "changes.undo",
    "name": "Preview an Undo",
    "action": "Preview an undo",
    "description": "Previews the reversal of an applied change as a new change, which POST /v1/changes/apply applies like any other. Only items the store still holds as the change left them are reversed; the others are listed in warnings as not_undone. Undoing a created listing ends it (it is not deleted); undoing an end relists it.",
    "httpMethod": "POST",
    "path": "/v1/changes/undo",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": false,
    "destructive": false,
    "fields": [
      {
        "name": "changeId",
        "field": "change_id",
        "displayName": "Change ID",
        "type": "string",
        "required": true,
        "description": "The applied change to reverse."
      }
    ]
  },
  {
    "resource": "jobs",
    "operation": "jobsRead",
    "operationId": "jobs.read",
    "name": "Read a Job",
    "action": "Read a job",
    "description": "Progress of background work, such as a change of more than 50 items being applied (job_id on the change). Read it again every few seconds until its state is succeeded, failed or cancelled; each item's result is on the change, GET /v1/changes?id=. Jobs write at each store's rate limit, one job per store at a time, so two stores' jobs run side by side.",
    "httpMethod": "GET",
    "path": "/v1/jobs",
    "paramsIn": "query",
    "paginated": false,
    "splitsData": false,
    "destructive": null,
    "fields": [
      {
        "name": "id",
        "field": "id",
        "displayName": "ID",
        "type": "string",
        "required": true,
        "description": "The job's id: job_id of a change applied in the background."
      }
    ]
  }
];
