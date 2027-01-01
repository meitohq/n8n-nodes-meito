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
    "description": "The connected stores that work now. client_ref keeps only one client's stores. GET /v1/connections also shows the ones that need reconnecting. A test key lists the sandbox's fake stores.",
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
    "description": "Every connected store with its status and the state of its product import. client_ref keeps only one client's stores. Connect your own store on the dashboard, or a client's with POST /v1/connect-links. A test key lists the sandbox's fake stores.",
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
    "description": "Creates a link your client opens to connect their own store, without an account. They pick a platform, approve and come back to your return_url. The store then appears in GET /v1/stores with your client_ref. One link connects one store. A test key's link opens a simulated approval.",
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
        "description": "Where the client's browser goes when they finish: https://, or http://localhost while you develop. These are added to its query: meito_result, meito_link_id and, once connected, meito_store_id."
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
    "description": "Whether the client connected a store, and which one. Check it when they come back: the address in their browser can be edited. Links are kept for 30 days after they expire.",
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
    "description": "Title, price, stock, SKU and barcode of each product, in the same shape for every platform. view=full adds description, photos, categories, product type and brand. Stores are read again at least once a day.",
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
    "description": "Orders with their items, totals, status and dates, newest first across stores. They never include the buyer's name, email, address or phone. Works with WooCommerce, PrestaShop and eBay (the last 90 days). Read live from the store, at most 20 stores at once: with more, pass store_id or client_ref. A store that could not be read is in stores_left_out with the reason, such as permission_missing for Shopify, which does not work yet. To hear of new orders, use the webhook event order.created.",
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
    "description": "Sells a product in a sandbox store: the order appears in GET /v1/orders, the stock goes down, and your test webhook gets order.created and stock.changed. Test keys only.",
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
    "description": "One store's products as a feed file, a page at a time, to upload yourself. For a link the channel fetches by itself, use POST /v1/feeds. Columns: id (sku_id for TikTok), title, description, availability, condition, price (19.99 EUR), link, image_link, brand, item_group_id, gtin and product_type. Google's file is tab-separated and adds mpn, identifier_exists, google_product_category, item_group_title, variant_option, color, size, gender, age_group, material and pattern. Products without a public page, an image or a price are left out and listed in skipped. Shopify, WooCommerce and PrestaShop stores only.",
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
    "description": "Creates a link with the store's products that Google, Meta, TikTok or Pinterest fetches by itself. Paste url once in the channel, as a scheduled feed or, for Google, as a product source in Merchant Center. It is rebuilt every day and after each change you apply. One link per store and channel. Shopify, WooCommerce and PrestaShop stores only.",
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
    "description": "The products a channel would refuse or limit: which field, why, and how to fix it. You can check before you create a feed. It does not open images or product pages, so an image that is too small, or a price that differs from the page, shows only in the channel.",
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
    "description": "Each feed link with its address, when it was last built and fetched, how many products are in it, and whether the last build worked.",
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
    "description": "Stops the address at once. To replace one that leaked, delete it, create it again and paste the new address in the channel. The channel keeps the products it has until you change its feed there.",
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
    "description": "The rules and edited products one store's feed for one channel follows now, and the last changes to them.",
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
    "description": "Changes what one channel sees, without touching the store: leave products out, rewrite the title, description, brand or product_type, or edit one product by hand. For Google you can also set google_product_category, mpn, identifier_exists, color, size, gender and age_group. Nothing changes yet: the answer counts the products that would change, with examples. Show it to the user, then apply it with POST /v1/feeds/rules/apply within an hour.",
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
    "description": "Makes previewed rules the feed's rules. The feed link is rebuilt at once, or within half an hour for a very large store, and the channel sees it at its next fetch. The store is not changed. Refused when the rules changed after the preview.",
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
    "description": "Previews going back to the rules from before an applied change. Apply the answer with POST /v1/feeds/rules/apply. Undo the newest change first.",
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
    "description": "Products that look the same in different stores: by SKU, then barcode, then similar titles. Nothing is linked until you send a proposal's confirm entry to POST /v1/matches. An ambiguous proposal has more than one product in a store: choose one per store first.",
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
    "description": "Links the same product across stores, one product per store. Send match_id to add stores to an existing match. Confirm many at once: all are saved or none.",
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
    "description": "Each linked product with its listing in every store, and the stores where it is not listed yet.",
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
    "description": "Takes products out of their matches. A match left with one product ends.",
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
    "description": "The products kept in sync and those that stopped, with the reason. Each stock update is a change with requested_via sync in GET /v1/changes.",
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
    "description": "Keeps a matched product's stock the same in its stores: a sale in one lowers it in the others. Stock is then written without asking each time, until you stop it, so get the user's agreement first. Every store must hold the same stock to start: one that differs is refused with each store's number. It stops by itself, and says why, when the right number is not clear. Works with Shopify, WooCommerce, PrestaShop and eBay. A sale in PrestaShop or eBay takes up to about half an hour to reach the others. Two stores can still sell the same last item in between.",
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
    "description": "Stops the matches you name, or all of them with stop_all true. A write already on its way may still land. The stock stays as it is.",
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
    "description": "What a new listing can take from the store: eBay business policies and locations; Etsy shipping profiles, processing profiles and return policies; TikTok Shop warehouses, manufacturers and responsible persons. A create that names none of a kind uses the default; when there are several and no default, name one. Empty for the other platforms.",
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
    "description": "Finds a category for an item: for a create's category_id (eBay, Etsy, Amazon, TikTok Shop) or an update's category_ids (Shopify, WooCommerce, PrestaShop, eBay). For a create, then read what the category needs with GET /v1/categories/attributes. Shopify, WooCommerce and PrestaShop creates take no category.",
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
    "description": "What a listing in this category needs: its attributes, required ones first, with the values they allow, and on eBay the conditions. Send them in a create item's attributes and ebay.condition_id.",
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
    "description": "Every write to a store starts here: update, create, end or relist up to 250 products. The answer shows each item's values before and after, and warnings. Nothing is written until POST /v1/changes/apply. Show the preview to the user first, or give them its url to apply it themselves. A price drop of more than 30% must be confirmed when you apply. An update can also set description, photos, category, product type, brand and barcode on Shopify, WooCommerce, PrestaShop and eBay (product type only on Shopify). A create on eBay, Etsy, Amazon or TikTok Shop also needs a category (GET /v1/categories), its required attributes (GET /v1/categories/attributes), at least one photo and, on eBay, a condition, on Etsy who and when made, on TikTok Shop the package weight; an Amazon create that names an asin needs none of these. from_product_id copies photos and description from a product in another store (only the description to Shopify, WooCommerce and PrestaShop).",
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
    "description": "Changes, newest first, with each item's result. Pass id for one change.",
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
    "description": "Applies a previewed change, once the user has agreed. If the store changed since the preview, nothing is written and the change becomes stale: preview again. Up to 50 items (10 when they set descriptions, photos, categories, product types, brands or barcodes) are applied in this call. A bigger change runs in the background: the answer has status applying and a job_id, it starts within 30 minutes, and GET /v1/jobs?id= shows its progress. A store takes one change at a time: meanwhile you get a retryable 409 store_busy and the preview stays valid. After a 503 change_outcome_unknown, apply the same change again a minute later: it is finished, not repeated. If nobody does, Meito finishes it by itself within about half an hour.",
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
    "description": "Previews putting back what an applied change did, as a new change you apply with POST /v1/changes/apply. Items edited since are left alone and listed in warnings as not_undone. Undoing a create ends the listing; undoing an end relists it.",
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
    "description": "Progress of a change running in the background (job_id on the change). Read it every few seconds until its state is succeeded, failed or cancelled. Each item's result is in GET /v1/changes?id=.",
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
    "description": "What the month costs and which client each part belongs to. Stores are counted once a day and the month is charged when it ends. Shopify stores cost nothing for now. A test key answers with a made-up bill.",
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
    "description": "Your webhook address, when it last accepted an event and its latest failure. Live and test keys each have their own.",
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
    "description": "Sends events to your server: when a product or its stock changes, when a WooCommerce, PrestaShop or eBay store gets an order, when a change you applied is done or fails, and when a stock sync stops by itself. The answer holds the signing secret, shown only once. One address for live keys and one for test keys: delete it to use another. Shopify and WooCommerce events usually arrive within a minute or two, PrestaShop and eBay ones within about half an hour.",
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
