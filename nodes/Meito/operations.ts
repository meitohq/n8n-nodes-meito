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
    "value": "orders",
    "name": "Orders"
  },
  {
    "value": "matching",
    "name": "Matching"
  },
  {
    "value": "stockSync",
    "name": "Stock Sync"
  },
  {
    "value": "changes",
    "name": "Changes"
  },
  {
    "value": "jobs",
    "name": "Jobs"
  },
  {
    "value": "billing",
    "name": "Billing"
  },
  {
    "value": "webhooks",
    "name": "Webhooks"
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
    "description": "Products from Meito's catalog copy of your stores: title, price, stock, SKU, barcode, the platform's ID and the match linking it to other stores. view=full adds description, photos, categories, product type and brand, to find what is missing or wrong before changing it with POST /v1/changes. A live key reads the copy of the workspace's connected stores, filled by an import when a store is linked; a test key reads the sandbox's fake stores.",
    "httpMethod": "GET",
    "path": "/v1/products",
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
        "description": "Only this product; the list is empty when there is none."
      },
      {
        "name": "storeId",
        "field": "store_id",
        "displayName": "Store ID",
        "type": "string",
        "required": false,
        "description": "Only this store's products: a connection ID from GET /v1/connections."
      },
      {
        "name": "view",
        "field": "view",
        "displayName": "View",
        "type": "string",
        "required": false,
        "description": "full adds each product's details (description, photos, categories, product type, brand), which are long: ask for them when you need them. summary by default.",
        "values": [
          "summary",
          "full"
        ]
      }
    ]
  },
  {
    "resource": "orders",
    "operation": "ordersList",
    "operationId": "orders.list",
    "name": "List Orders",
    "action": "List orders",
    "description": "Orders of your Shopify, WooCommerce, PrestaShop and eBay stores in one shape: items, totals, status and dates, each item with its product in GET /v1/products. They never carry the buyer's name, email, address or phone: Meito does not ask the store for them. Meito reads the orders from the stores while you wait and keeps no copy, so what you get is current. Newest first across stores, at most 20 stores at once: with more, pass store_id or client_ref. Shopify stores have to let Meito read their orders, which Meito's Shopify app does not ask for yet: until then they are in stores_left_out as permission_missing. Shopify gives apps the last 60 days of orders, eBay the last 90. A PrestaShop store's key has to allow View on orders, order_details, order_states and order_slip; until it does, the store is in stores_left_out as permission_missing. eBay limits the calls all Meito users make together, so an eBay store can be unavailable until the next day once it has used its share. Etsy, Amazon and TikTok Shop stores are named in stores_left_out. New orders also arrive as the webhook event order.created. A test key reads made-up orders.",
    "httpMethod": "GET",
    "path": "/v1/orders",
    "paramsIn": "query",
    "paginated": true,
    "pageLimit": 50,
    "splitsData": true,
    "destructive": null,
    "fields": [
      {
        "name": "id",
        "field": "id",
        "displayName": "ID",
        "type": "string",
        "required": false,
        "description": "Only this order; the list is empty when there is none."
      },
      {
        "name": "storeId",
        "field": "store_id",
        "displayName": "Store ID",
        "type": "string",
        "required": false,
        "description": "Only this store's orders: a connection ID from GET /v1/connections, or a sandbox store with a test key."
      },
      {
        "name": "clientRef",
        "field": "client_ref",
        "displayName": "Client Reference",
        "type": "string",
        "required": false,
        "description": "Only the stores of this client: the client_ref given when creating their connect link."
      },
      {
        "name": "status",
        "field": "status",
        "displayName": "Status",
        "type": "string",
        "required": false,
        "description": "Only orders with this status now.",
        "values": [
          "unpaid",
          "to_fulfill",
          "fulfilled",
          "refunded",
          "cancelled",
          "other"
        ]
      },
      {
        "name": "createdFrom",
        "field": "created_from",
        "displayName": "Created From",
        "type": "string",
        "required": false,
        "description": "Only orders placed at or after this time (ISO 8601)."
      },
      {
        "name": "createdTo",
        "field": "created_to",
        "displayName": "Created To",
        "type": "string",
        "required": false,
        "description": "Only orders placed at or before this time (ISO 8601)."
      }
    ]
  },
  {
    "resource": "orders",
    "operation": "ordersSimulate",
    "operationId": "orders.simulate",
    "name": "Place a Test Order",
    "action": "Place a test order",
    "description": "Sells a product in a sandbox store, as a buyer would: the order appears in GET /v1/orders, the stock goes down, and order.created and stock.changed go to your test webhook address. Test keys only; it never touches a real store.",
    "httpMethod": "POST",
    "path": "/v1/orders/simulate",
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
        "description": "The sandbox store that sells: sandbox-store-1, sandbox-store-2, or a client's fake Shopify or eBay store."
      },
      {
        "name": "productId",
        "field": "product_id",
        "displayName": "Product ID",
        "type": "string",
        "required": false,
        "description": "What is sold; a product in stock when absent."
      },
      {
        "name": "quantity",
        "field": "quantity",
        "displayName": "Quantity",
        "type": "integer",
        "required": false,
        "description": "Units sold; 1 by default."
      }
    ]
  },
  {
    "resource": "catalog",
    "operation": "feedsRead",
    "operationId": "feeds.read",
    "name": "Export a Catalog Feed",
    "action": "Export a catalog feed",
    "description": "One store's products as a catalog feed for Meta, TikTok, Pinterest or Google, a page at a time, to upload in the channel's catalog manager. To give the channel one address it fetches by itself, create a feed link with POST /v1/feeds instead. Columns: id (sku_id for TikTok), title, description, availability (in stock or out of stock), condition (always new), price (19.99 EUR), link, image_link, brand, item_group_id (the product a variant belongs to), gtin (the barcode, when it is all digits) and product_type (the merchant's own category, levels joined with ' > '). Google's file is tab-separated, says in_stock or out_of_stock, and adds mpn, identifier_exists, google_product_category, item_group_title, variant_option, color, size, gender, age_group, material and pattern. Built from Meito's catalog copy as of the store's last import, which Meito refreshes daily: a description falls back to the title and a brand to the store's name (not for Google), and a product shoppers cannot see, or without an image or a price, is left out and listed in skipped. The feed's rules (POST /v1/feeds/rules) are followed. Shopify, WooCommerce and PrestaShop stores only: eBay and Etsy listings cannot be exported (their API terms).",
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
        "description": "meta (Facebook and Instagram catalogs), tiktok (TikTok Ads catalogs, not TikTok Shop), pinterest (Pinterest catalogs) or google (Google Merchant Center, for Google Shopping).",
        "values": [
          "meta",
          "tiktok",
          "pinterest",
          "google"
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
    "resource": "catalog",
    "operation": "feedsCreate",
    "operationId": "feeds.create",
    "name": "Create a Feed Link",
    "action": "Create a feed link",
    "description": "Creates an address that a channel fetches by itself: the store's whole catalog as one file for Meta, TikTok, Pinterest or Google (CSV, tab-separated for Google). Paste it as a scheduled feed in the channel's catalog manager, or as a product source in Google Merchant Center. Meito builds the file again after each time it reads the store, at least once a day, and after each change you apply through Meito; if a refresh fails, the last good file stays. A store has one link per channel. Check the products first with GET /v1/feeds/check. eBay and Etsy listings cannot be exported (their API terms).",
    "httpMethod": "POST",
    "path": "/v1/feeds",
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
        "description": "The store: a connection ID from GET /v1/connections (Shopify, WooCommerce or PrestaShop), or a sandbox store with a test key."
      },
      {
        "name": "channel",
        "field": "channel",
        "displayName": "Channel",
        "type": "string",
        "required": true,
        "description": "meta (Facebook and Instagram catalogs), tiktok (TikTok Ads catalogs, not TikTok Shop), pinterest (Pinterest catalogs) or google (Google Merchant Center, for Google Shopping).",
        "values": [
          "meta",
          "tiktok",
          "pinterest",
          "google"
        ]
      }
    ]
  },
  {
    "resource": "catalog",
    "operation": "feedsCheck",
    "operationId": "feeds.check",
    "name": "Check a Catalog Feed",
    "action": "Check a catalog feed",
    "description": "Lists the products of a store that a channel would refuse or limit, before you give it the feed: which field, why, and how to fix it. It checks Meito's copy of the store against the channel's published rules; it does not open images or product pages, so an image that is too small, or a price that differs from the page, shows only in the channel. No feed link is needed.",
    "httpMethod": "GET",
    "path": "/v1/feeds/check",
    "paramsIn": "query",
    "paginated": true,
    "pageLimit": 200,
    "splitsData": true,
    "destructive": null,
    "fields": [
      {
        "name": "storeId",
        "field": "store_id",
        "displayName": "Store ID",
        "type": "string",
        "required": true,
        "description": "The store to check: a connection ID from GET /v1/connections (Shopify, WooCommerce or PrestaShop), or a sandbox store with a test key."
      },
      {
        "name": "channel",
        "field": "channel",
        "displayName": "Channel",
        "type": "string",
        "required": true,
        "description": "meta (Facebook and Instagram catalogs), tiktok (TikTok Ads catalogs, not TikTok Shop), pinterest (Pinterest catalogs) or google (Google Merchant Center, for Google Shopping).",
        "values": [
          "meta",
          "tiktok",
          "pinterest",
          "google"
        ]
      }
    ]
  },
  {
    "resource": "catalog",
    "operation": "feedsList",
    "operationId": "feeds.list",
    "name": "List Feed Links",
    "action": "List feed links",
    "description": "The feed links of this workspace, in the key's mode, each with its address, when its file was last built and last fetched, how many products are in it, and whether its last refresh worked.",
    "httpMethod": "GET",
    "path": "/v1/feeds/links",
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
        "required": false,
        "description": "Only this store's links."
      },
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
    "resource": "catalog",
    "operation": "feedsDelete",
    "operationId": "feeds.delete",
    "name": "Delete a Feed Link",
    "action": "Delete a feed link",
    "description": "The address stops working at once and its file is deleted. To replace an address that leaked, delete the link and create it again: the new one has another address, which you then paste in the channel. The channel keeps the products it already has until you change its feed there.",
    "httpMethod": "POST",
    "path": "/v1/feeds/delete",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": false,
    "destructive": true,
    "fields": [
      {
        "name": "id",
        "field": "id",
        "displayName": "ID",
        "type": "string",
        "required": true,
        "description": "The feed link's id, from GET /v1/feeds/links."
      }
    ]
  },
  {
    "resource": "catalog",
    "operation": "rulesRead",
    "operationId": "rules.read",
    "name": "Read a Feed's Rules",
    "action": "Read a feed's rules",
    "description": "The rules and hand-edited products that one store's feed for one channel follows now, and the last changes to them.",
    "httpMethod": "GET",
    "path": "/v1/feeds/rules",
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
        "description": "The store, as for GET /v1/feeds."
      },
      {
        "name": "channel",
        "field": "channel",
        "displayName": "Channel",
        "type": "string",
        "required": true,
        "description": "meta (Facebook and Instagram catalogs), tiktok (TikTok Ads catalogs, not TikTok Shop), pinterest (Pinterest catalogs) or google (Google Merchant Center, for Google Shopping).",
        "values": [
          "meta",
          "tiktok",
          "pinterest",
          "google"
        ]
      }
    ]
  },
  {
    "resource": "catalog",
    "operation": "rulesPreview",
    "operationId": "rules.preview",
    "name": "Preview Feed Rules",
    "action": "Preview feed rules",
    "description": "Changes what one store's feed for one channel says, without touching the store: leave products out by a condition, rewrite the title, description, brand or product_type from a template, or set one product's values by hand. For Google, rules and edits also set google_product_category, mpn, identifier_exists, color, size, gender and age_group. This call changes nothing yet: it runs the rules on the store's products and answers how many change, with examples before and after. Show that to the user, then apply it with POST /v1/feeds/rules/apply within an hour. Rules run the same way every time the feed is built, new products included. When the whole store was checked, a product_id that is not in it is refused (product_not_found).",
    "httpMethod": "POST",
    "path": "/v1/feeds/rules",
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
        "description": "The store, as for GET /v1/feeds."
      },
      {
        "name": "channel",
        "field": "channel",
        "displayName": "Channel",
        "type": "string",
        "required": true,
        "description": "meta (Facebook and Instagram catalogs), tiktok (TikTok Ads catalogs, not TikTok Shop), pinterest (Pinterest catalogs) or google (Google Merchant Center, for Google Shopping).",
        "values": [
          "meta",
          "tiktok",
          "pinterest",
          "google"
        ]
      },
      {
        "name": "rules",
        "field": "rules",
        "displayName": "Rules",
        "type": "json",
        "required": false,
        "description": "The feed's whole list of rules, at most 50, replacing the ones it has: read them first with GET /v1/feeds/rules to add to them. An empty list removes them all; left out, they stay.",
        "json": "array"
      },
      {
        "name": "products",
        "field": "products",
        "displayName": "Products",
        "type": "json",
        "required": false,
        "description": "Products to edit by hand, each replacing the edit that product had. An entry with only product_id removes its edit. Products not named keep theirs. At most 200 at a time and 1000 in a feed.",
        "json": "array"
      }
    ]
  },
  {
    "resource": "catalog",
    "operation": "rulesApply",
    "operationId": "rules.apply",
    "name": "Apply Feed Rules",
    "action": "Apply feed rules",
    "description": "Makes a previewed change the feed's rules. GET /v1/feeds and GET /v1/feeds/check follow it at once, and a feed link's file is built again now, or within half an hour for a very large store; when the rules leave no product, the link keeps its last file. The channel sees it the next time it fetches the link. The store is not written to. Refused when the feed's rules changed after the preview.",
    "httpMethod": "POST",
    "path": "/v1/feeds/rules/apply",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": false,
    "destructive": true,
    "fields": [
      {
        "name": "id",
        "field": "id",
        "displayName": "ID",
        "type": "string",
        "required": true,
        "description": "The change's id, from POST /v1/feeds/rules or its history."
      }
    ]
  },
  {
    "resource": "catalog",
    "operation": "rulesUndo",
    "operationId": "rules.undo",
    "name": "Undo Feed Rules",
    "action": "Undo feed rules",
    "description": "Previews going back to the rules and hand edits the feed had before an applied change; apply the answer with POST /v1/feeds/rules/apply. Only what the feed follows now can be undone: undo newer changes first.",
    "httpMethod": "POST",
    "path": "/v1/feeds/rules/undo",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": false,
    "destructive": false,
    "fields": [
      {
        "name": "id",
        "field": "id",
        "displayName": "ID",
        "type": "string",
        "required": true,
        "description": "The change's id, from POST /v1/feeds/rules or its history."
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
    "resource": "stockSync",
    "operation": "syncsList",
    "operationId": "syncs.list",
    "name": "List Stock Syncs",
    "action": "List stock syncs",
    "description": "The matches whose stock Meito keeps in step, those on and those that stopped, with the reason. Each write a sync makes is an ordinary change with requested_via sync: read them with GET /v1/changes.",
    "httpMethod": "GET",
    "path": "/v1/stock-syncs",
    "paramsIn": "query",
    "paginated": true,
    "pageLimit": 100,
    "splitsData": true,
    "destructive": null,
    "fields": [
      {
        "name": "matchId",
        "field": "match_id",
        "displayName": "Match ID",
        "type": "string",
        "required": false,
        "description": "Only this match's sync."
      },
      {
        "name": "status",
        "field": "status",
        "displayName": "Status",
        "type": "string",
        "required": false,
        "description": "Only these.",
        "values": [
          "on",
          "stopped"
        ]
      }
    ]
  },
  {
    "resource": "stockSync",
    "operation": "syncsStart",
    "operationId": "syncs.start",
    "name": "Start Stock Sync",
    "action": "Start stock sync",
    "description": "From now on, when the stock of a matched product changes in one store, Meito writes the same change to the others without asking, until you stop it. Get the user's agreement first. Every store must hold the same stock to start; one that differs is refused with each store's number, so set them equal with a change and start again. Sales in several stores at once are added up. Meito stops a match by itself, and says why, when it cannot tell the right number. Works on Shopify, WooCommerce, PrestaShop and eBay stores, and on every sandbox store. Shopify and WooCommerce tell Meito of a sale; Meito checks PrestaShop and eBay about every half hour, so a sale there takes that long to reach the others. It shortens the time in which two stores can sell the same last item; it cannot rule it out.",
    "httpMethod": "POST",
    "path": "/v1/stock-syncs",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": true,
    "destructive": true,
    "fields": [
      {
        "name": "matchIds",
        "field": "match_ids",
        "displayName": "Match IDs",
        "type": "string-list",
        "required": true,
        "description": "The matches whose stores follow each other from now on."
      }
    ]
  },
  {
    "resource": "stockSync",
    "operation": "syncsStop",
    "operationId": "syncs.stop",
    "name": "Stop Stock Sync",
    "action": "Stop stock sync",
    "description": "Stop the matches you name, or all of them with stop_all true. No new write starts after this answers; one already on its way to a store may still land. The stock stays as it is in every store.",
    "httpMethod": "POST",
    "path": "/v1/stock-syncs/stop",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": false,
    "destructive": false,
    "fields": [
      {
        "name": "matchIds",
        "field": "match_ids",
        "displayName": "Match IDs",
        "type": "string-list",
        "required": false,
        "description": "The matches to stop."
      },
      {
        "name": "stopAll",
        "field": "stop_all",
        "displayName": "Stop All",
        "type": "boolean",
        "required": false,
        "description": "Stop every sync of this workspace and mode."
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
        "description": "The store: an id from GET /v1/stores."
      }
    ]
  },
  {
    "resource": "changes",
    "operation": "categoriesSearch",
    "operationId": "categories.search",
    "name": "Find a Category",
    "action": "Find a category",
    "description": "Categories of a store that fit an item, for a create item's category_id (eBay, Etsy, Amazon, TikTok Shop) or an update's category_ids (Shopify, WooCommerce, PrestaShop, eBay). eBay and Amazon (whose categories are product types) suggest them from the words; on Etsy and TikTok Shop Meito matches the words against the platform's seller categories. On Shopify they come from its product taxonomy; on WooCommerce and PrestaShop they are the store's own. For a create, then read the category's attributes with GET /v1/categories/attributes; Shopify, WooCommerce and PrestaShop creates take no category.",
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
        "description": "The store: an id from GET /v1/stores."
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
        "description": "The store: an id from GET /v1/stores."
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
    "description": "Every write to a store starts here. Meito reads the listings from the live store and returns the change unapplied: each item's values before and after, warnings, and whether a price drop of more than 30% needs confirming. Nothing is written until POST /v1/changes/apply. Show the preview to the user before applying it, or give them its url, where they can apply it themselves. An update can also set a product's description, photos, category, product type, brand and barcode on Shopify, WooCommerce, PrestaShop and eBay (a product type only on Shopify); a field the store's platform cannot take is refused with field_not_supported. A test key changes the sandbox; a live key changes a connected Shopify, WooCommerce, PrestaShop (8.0 or later), eBay, Etsy, Amazon or TikTok Shop store. A create on eBay, Etsy, Amazon or TikTok Shop also needs a category (GET /v1/categories), the category's required attributes (GET /v1/categories/attributes), at least one photo and, on eBay, a condition, on Etsy who and when made, on TikTok Shop the package weight; an Amazon create that names an asin needs none of these. from_product_id copies photos and description from a product in another store, and the store's settings (GET /v1/stores/settings) are filled in when the store has one of a kind. The preview checks all of it with the store and lists every problem at once, and its listing shows what will be created.",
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
        "description": "1 to 250 items, at most 50 of them create. update changes a product's title, price, stock, description, photos, category, product type, brand or barcode (the last six on Shopify, WooCommerce, PrestaShop and eBay, in at most 100 items); create adds a new product and listing (on Shopify it is published to the Online Store, and a not_published warning says when the store cannot publish it); end ends a product's listing; relist makes an ended listing active again (a relist_notice warning says when the platform does more: eBay relists as a new listing with a new item number). A change of more than 50 items, or of more than 10 that set those six, is applied in the background by a job.",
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
    "description": "Applies a previewed change once the user has confirmed it. Meito reads the listings again first: if the store changed since the preview, nothing is written and the change becomes stale (preview again). A change of up to 50 items (10 when they set descriptions, photos, categories, product types, brands or barcodes) is applied in this request and each item's result is returned. A bigger one is applied in the background: the answer is the change with status applying and a job_id, the job starts within 30 minutes (Meito runs background work every 30 minutes) and writes at the store's rate limit, and GET /v1/jobs?id= shows its progress while GET /v1/changes?id= shows each item's result. A store applies one change at a time, so each change reads the store only after the one before it has written: while another change of the store is being applied (in a request, or in the background until its job ends), apply answers a retryable 409 store_busy and the preview stays valid. A change applies once; a retry with the same Idempotency-Key returns the first result. When the platform does not confirm a write, the answer is a retryable 503 change_outcome_unknown: the change keeps its store for a minute, since the platform may still run the write, then apply the same change again and Meito finishes it from what the store holds.",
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
    "description": "Previews the reversal of an applied change as a new change, which POST /v1/changes/apply applies like any other. Only items the store still holds as the change left them are reversed; the others are listed in warnings as not_undone. Every field goes back to what the store held, photos included: a photo removed on WooCommerce stays in its media library, and undo puts it back from there. Undoing a created listing ends it (it is not deleted); undoing an end relists it.",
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
  },
  {
    "resource": "billing",
    "operation": "billingRead",
    "operationId": "billing.read",
    "name": "Read the Bill",
    "action": "Read the bill",
    "description": "What a month costs and which client each part belongs to, so an agency can pass it on. Stores are counted once a day while they are connected, and the month is charged when it ends. Shopify stores cost nothing for now. A test key answers with a made-up bill for the sandbox's stores.",
    "httpMethod": "GET",
    "path": "/v1/billing",
    "paramsIn": "query",
    "paginated": false,
    "splitsData": false,
    "destructive": null,
    "fields": [
      {
        "name": "period",
        "field": "period",
        "displayName": "Period",
        "type": "string",
        "required": false,
        "description": "This UTC month (the default) or the one before.",
        "values": [
          "current",
          "previous"
        ]
      }
    ]
  },
  {
    "resource": "webhooks",
    "operation": "webhooksList",
    "operationId": "webhooks.list",
    "name": "Read Your Webhook Address",
    "action": "Read your webhook address",
    "description": "The address that receives this workspace's events, with when it last accepted one and its latest failure. A live key reads the one for your connected stores, a test key the one for the sandbox.",
    "httpMethod": "GET",
    "path": "/v1/webhooks",
    "paramsIn": null,
    "paginated": false,
    "splitsData": true,
    "destructive": null,
    "fields": []
  },
  {
    "resource": "webhooks",
    "operation": "webhooksCreate",
    "operationId": "webhooks.create",
    "name": "Set Your Webhook Address",
    "action": "Set your webhook address",
    "description": "Meito posts an event to this address when a product or its stock changes in a store, when a WooCommerce, PrestaShop or eBay store gets an order (a Shopify store too, once it lets Meito read its orders), when a change you asked for is applied or fails, and when a stock sync stops by itself. A workspace has one address for live keys and one for test keys; delete the current one to use another. The answer holds the signing secret, shown only once. Shopify and WooCommerce tell Meito of a change, usually within a minute or two. PrestaShop and eBay stores do not, so Meito checks them about every half hour. Other stores' changes arrive when Meito next reads them.",
    "httpMethod": "POST",
    "path": "/v1/webhooks",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": false,
    "destructive": false,
    "fields": [
      {
        "name": "url",
        "field": "url",
        "displayName": "URL",
        "type": "string",
        "required": true,
        "description": "A public https:// address of your server. Addresses inside private networks are refused."
      }
    ]
  },
  {
    "resource": "webhooks",
    "operation": "webhooksDelete",
    "operationId": "webhooks.delete",
    "name": "Delete Your Webhook Address",
    "action": "Delete your webhook address",
    "description": "Stops the events and drops the ones not delivered yet. A new address gets a new secret.",
    "httpMethod": "POST",
    "path": "/v1/webhooks/delete",
    "paramsIn": "body",
    "paginated": false,
    "splitsData": false,
    "destructive": true,
    "fields": [
      {
        "name": "id",
        "field": "id",
        "displayName": "ID",
        "type": "string",
        "required": true,
        "description": "The address's id, from GET /v1/webhooks."
      }
    ]
  }
];
