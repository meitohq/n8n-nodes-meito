/** How a field's value becomes the value sent: the CLI's flag types (issue 139). */
export type FieldType =
  | "string"
  | "integer"
  | "number"
  | "boolean"
  | "string-list"
  | "json";

/** One field of an operation: a query parameter or a top-level body field. */
export type MeitoField = {
  /** The n8n parameter name: `storeId` for `store_id`. */
  name: string;
  /** The query parameter or body field it fills. */
  field: string;
  displayName: string;
  type: FieldType;
  required: boolean;
  description: string;
  /** The values the API accepts, when it lists them. */
  values?: readonly string[];
  /** For a JSON field, whether the API takes a list or an object there. */
  json?: "array" | "object";
};

/** One n8n operation: one API operation, under its tag as the Resource. */
export type MeitoOperation = {
  resource: string;
  /** The n8n operation value: `productsList` for `products.list`. */
  operation: string;
  operationId: string;
  /** Shown in the Operation list, Title Case. */
  name: string;
  /** The action n8n names the step and the AI tool after, sentence case. */
  action: string;
  description: string;
  httpMethod: string;
  path: string;
  paramsIn: "query" | "body" | null;
  /** A list paged with `next_cursor`: "Return All" and "Limit" replace `cursor` and `limit`. */
  paginated: boolean;
  /** The largest page the API serves, for a paged list. */
  pageLimit?: number;
  /** The answer's `data` list is returned as one n8n item per entry. */
  splitsData: boolean;
  /** Null for a read; for a write, whether it can overwrite or remove data. */
  destructive: boolean | null;
  fields: readonly MeitoField[];
};

export type MeitoResource = { value: string; name: string };
