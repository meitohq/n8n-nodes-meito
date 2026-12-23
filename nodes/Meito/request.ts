import type { IDataObject } from "n8n-workflow";

import type { MeitoField, MeitoOperation } from "./spec.js";

/** Where the node sends every request: the public API. */
export const API_URL = "https://api.meito.dev";

/** A field's value that cannot be sent as given. */
export class FieldError extends Error {
  readonly field: MeitoField;
  constructor(field: MeitoField, message: string) {
    super(message);
    this.field = field;
  }
}

/** The query string or JSON body an operation sends. */
export type RequestParts = {
  qs: IDataObject;
  body: IDataObject | undefined;
};

/**
 * The request an operation makes from its fields' values: `required` are the fields shown on
 * their own (by n8n name), `additional` the "Additional Fields" collection. An optional field left
 * out or empty is not sent. JSON fields take JSON text or an already parsed value (an expression).
 */
export function requestParts(
  operation: MeitoOperation,
  required: Record<string, unknown>,
  additional: Record<string, unknown>,
): RequestParts {
  const values: IDataObject = {};
  for (const field of operation.fields) {
    const raw = field.required ? required[field.name] : additional[field.name];
    if (!field.required && (raw === undefined || raw === null || raw === "")) {
      continue;
    }
    values[field.field] = fieldValue(field, raw) as IDataObject[string];
  }
  return operation.paramsIn === "body"
    ? { qs: {}, body: values }
    : { qs: values, body: operation.httpMethod === "GET" ? undefined : {} };
}

/** A field's value as the API takes it. */
export function fieldValue(field: MeitoField, raw: unknown): unknown {
  switch (field.type) {
    case "integer":
    case "number": {
      const value = typeof raw === "number" ? raw : Number(raw);
      if (
        !Number.isFinite(value) ||
        (field.type === "integer" && !Number.isInteger(value))
      ) {
        throw new FieldError(
          field,
          `${field.displayName} must be ${field.type === "integer" ? "a whole number" : "a number"}`,
        );
      }
      return value;
    }
    case "boolean":
      return raw === true || raw === "true";
    case "string-list":
      if (Array.isArray(raw)) return raw.map(String);
      return String(raw ?? "")
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean);
    case "json": {
      if (typeof raw !== "string") return raw;
      const parsed = parseJson(raw);
      if (!parsed.ok)
        throw new FieldError(field, `${field.displayName} must be valid JSON`);
      return parsed.value;
    }
    default:
      return String(raw ?? "");
  }
}

function parseJson(text: string): { ok: true; value: unknown } | { ok: false } {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch {
    return { ok: false };
  }
}

/**
 * The Idempotency-Key of a write the node was not given one for: a hash of the execution, the
 * node, the item and the request, so n8n's Retry On Fail (same execution, same request) replays
 * the first answer instead of writing again, while a different request or execution is new.
 */
export function derivedIdempotencyKey(parts: {
  executionId: string;
  nodeId: string;
  itemIndex: number;
  method: string;
  path: string;
  body: unknown;
}): string {
  const text = JSON.stringify([
    parts.executionId,
    parts.nodeId,
    parts.itemIndex,
    parts.method,
    parts.path,
    parts.body ?? null,
  ]);
  return `n8n-${hash(text, 0x9e3779b9)}${hash(text, 0x85ebca6b)}`;
}

/** A 53-bit string hash (cyrb53), as 14 hex digits. Not for security: it only keys a retry. */
function hash(text: string, seed: number): string {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    h1 = Math.imul(h1 ^ code, 2654435761);
    h2 = Math.imul(h2 ^ code, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0))
    .toString(16)
    .padStart(14, "0");
}

/** The error body every Meito route answers with (`code`, `message`, `request_id`, …). */
export type MeitoErrorBody = {
  code?: unknown;
  message?: unknown;
  request_id?: unknown;
  retryable?: unknown;
  agent_hint?: unknown;
  invalid_fields?: unknown;
};

/** What n8n shows for a refused call: the API's code and message, then its hint and fields. */
export function errorText(
  status: number,
  body: unknown,
): { message: string; description: string } {
  const error = (
    body && typeof body === "object" ? body : {}
  ) as MeitoErrorBody;
  const code = typeof error.code === "string" ? error.code : `http_${status}`;
  const message =
    typeof error.message === "string"
      ? error.message
      : `Meito answered ${status}`;
  const lines: string[] = [];
  if (typeof error.agent_hint === "string") lines.push(error.agent_hint);
  if (Array.isArray(error.invalid_fields)) {
    for (const field of error.invalid_fields) {
      if (field && typeof field === "object") {
        const { path, message: problem } = field as Record<string, unknown>;
        if (typeof path === "string" && typeof problem === "string") {
          lines.push(`${path}: ${problem}`);
        }
      }
    }
  }
  if (error.retryable === true) {
    lines.push("Retrying may succeed (turn on Retry On Fail).");
  }
  if (typeof error.request_id === "string") {
    lines.push(`Request ID: ${error.request_id}`);
  }
  return { message: `${code}: ${message}`, description: lines.join("\n") };
}
