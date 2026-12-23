import type { INodeProperties, INodePropertyOptions } from "n8n-workflow";

import { OPERATIONS, RESOURCES } from "./operations.js";
import type { MeitoField, MeitoOperation } from "./spec.js";

/** A paged list returns this many entries when "Return All" is off and no limit is given. */
export const DEFAULT_LIMIT = 50;

/**
 * The node's fields, built from the generated operation table: Resource, then one Operation list
 * per resource, then each operation's fields. Required fields stand on their own; optional ones
 * are under "Additional Fields", sent only when added. A paged list has "Return All" and "Limit";
 * a write has "Options" with its Idempotency Key.
 */
export function nodeProperties(
  resources = RESOURCES,
  operations = OPERATIONS,
): INodeProperties[] {
  const firstResource = resources[0]?.value;
  if (!firstResource) throw new Error("The Meito node has no resources");
  const properties: INodeProperties[] = [
    {
      displayName: "Resource",
      name: "resource",
      type: "options",
      noDataExpression: true,
      options: resources.map(({ name, value }) => ({ name, value })),
      default: firstResource,
    },
  ];
  for (const resource of resources) {
    const ofResource = operations.filter(
      (operation) => operation.resource === resource.value,
    );
    const firstOperation = ofResource[0]?.operation;
    if (!firstOperation) continue;
    properties.push({
      displayName: "Operation",
      name: "operation",
      type: "options",
      noDataExpression: true,
      displayOptions: { show: { resource: [resource.value] } },
      options: ofResource.map(
        (operation): INodePropertyOptions => ({
          name: operation.name,
          value: operation.operation,
          action: operation.action,
          description: operation.description,
        }),
      ),
      default: firstOperation,
    });
  }
  for (const operation of operations) {
    properties.push(...operationProperties(operation));
  }
  return properties;
}

function operationProperties(operation: MeitoOperation): INodeProperties[] {
  const show = {
    resource: [operation.resource],
    operation: [operation.operation],
  };
  const properties: INodeProperties[] = operation.fields
    .filter(({ required }) => required)
    .map((field) => ({
      ...fieldProperty(field),
      required: true,
      displayOptions: { show },
    }));
  if (operation.paginated) {
    properties.push(
      {
        displayName: "Return All",
        name: "returnAll",
        type: "boolean",
        default: false,
        description:
          "Whether to return all results or only up to a given limit",
        displayOptions: { show },
      },
      {
        displayName: "Limit",
        name: "limit",
        type: "number",
        // DEFAULT_LIMIT, written out: n8n's linter wants 50 as a literal.
        default: 50,
        typeOptions: { minValue: 1 },
        description: "Max number of results to return",
        displayOptions: { show: { ...show, returnAll: [false] } },
      },
    );
  }
  const optional = operation.fields.filter(({ required }) => !required);
  if (optional.length > 0) {
    properties.push({
      displayName: "Additional Fields",
      name: "additionalFields",
      type: "collection",
      placeholder: "Add Field",
      default: {},
      displayOptions: { show },
      options: optional.map(fieldProperty),
    });
  }
  if (operation.httpMethod !== "GET") {
    properties.push({
      displayName: "Options",
      name: "options",
      type: "collection",
      placeholder: "Add Option",
      default: {},
      displayOptions: { show },
      options: [
        {
          displayName: "Idempotency Key",
          name: "idempotencyKey",
          type: "string",
          default: "",
          description:
            "Send the same key again to retry this call without repeating its effect (8 to 128 letters, digits, _ . : -). Without one, the node derives a key from the execution, the node and the request, so n8n's Retry On Fail never repeats a write.",
        },
      ],
    });
  }
  return properties;
}

/** The n8n field for an API field. */
export function fieldProperty(field: MeitoField): INodeProperties {
  const base = {
    displayName: field.displayName,
    name: field.name,
    description: field.description,
  };
  if (field.values && field.values.length > 0) {
    return {
      ...base,
      type: "options",
      options: [...field.values]
        .sort()
        .map((value) => ({ name: optionName(value), value })),
      default: field.values[0] ?? "",
    };
  }
  switch (field.type) {
    case "integer":
      return {
        ...base,
        type: "number",
        default: 0,
        typeOptions: { numberPrecision: 0 },
      };
    case "number":
      return { ...base, type: "number", default: 0 };
    case "boolean":
      return { ...base, type: "boolean", default: false };
    case "string-list":
      return {
        ...base,
        type: "string",
        default: "",
        description: `${field.description} Separate several with commas.`,
      };
    case "json":
      return {
        ...base,
        type: "json",
        default: field.json === "array" ? "[]" : "{}",
      };
    default:
      return { ...base, type: "string", default: "" };
  }
}

/** `tiktok` is "Tiktok", `meta` "Meta": an option's name in Title Case. */
function optionName(value: string): string {
  return value
    .split(/[_-]/)
    .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(" ");
}
