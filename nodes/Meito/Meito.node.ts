import type {
  IDataObject,
  IExecuteFunctions,
  IHttpRequestMethods,
  IHttpRequestOptions,
  IN8nHttpFullResponse,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
  JsonObject,
} from "n8n-workflow";
import {
  NodeApiError,
  NodeConnectionTypes,
  NodeOperationError,
} from "n8n-workflow";

import { DEFAULT_LIMIT, nodeProperties } from "./description.js";
import { OPERATIONS } from "./operations.js";
import {
  API_URL,
  derivedIdempotencyKey,
  errorText,
  requestParts,
} from "./request.js";
import type { MeitoOperation } from "./spec.js";
import { VERSION } from "./version.js";

/** The credential the node signs its requests with. */
export const CREDENTIAL = "meitoApi";

/**
 * The error body of each call Meito refused, for "Continue On Fail" (`{ error: body }`). n8n's
 * linter allows throwing only its own error classes, so the body is kept beside the error.
 */
const refusals = new WeakMap<object, IDataObject>();

/**
 * The Meito node (issue 31): every API-key operation of the Meito API except API keys, generated
 * from its OpenAPI document (`operations.ts`), so it changes stores and marketplaces with the same
 * preview, apply and undo as the API. Usable as an AI Agent's tool.
 */
export class Meito implements INodeType {
  description: INodeTypeDescription = {
    displayName: "Meito",
    name: "meito",
    icon: {
      light: "file:../../icons/meito.svg",
      dark: "file:../../icons/meito.dark.svg",
    },
    group: ["transform"],
    version: 1,
    subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
    description:
      "Read catalogs and change listings across Shopify, WooCommerce, PrestaShop, eBay, Etsy and more, with a preview before every write and an undo after it",
    defaults: { name: "Meito" },
    usableAsTool: true,
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    credentials: [{ name: CREDENTIAL, required: true }],
    properties: nodeProperties(),
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const output: INodeExecutionData[] = [];
    for (let itemIndex = 0; itemIndex < items.length; itemIndex += 1) {
      try {
        const resource = this.getNodeParameter("resource", itemIndex) as string;
        const name = this.getNodeParameter("operation", itemIndex) as string;
        const operation = OPERATIONS.find(
          (candidate) =>
            candidate.resource === resource && candidate.operation === name,
        );
        if (!operation) {
          throw new NodeOperationError(
            this.getNode(),
            `The operation ${resource} ${name} is unknown`,
            { itemIndex },
          );
        }
        for (const json of await run.call(this, operation, itemIndex)) {
          output.push({ json, pairedItem: { item: itemIndex } });
        }
      } catch (error) {
        if (this.continueOnFail()) {
          output.push({
            json: {
              error: refusals.get(error as object) ?? {
                message: (error as Error).message,
              },
            },
            pairedItem: { item: itemIndex },
          });
          continue;
        }
        // Either constructor hands back an error of its own class unchanged.
        if (error instanceof NodeOperationError) {
          throw new NodeOperationError(this.getNode(), error, { itemIndex });
        }
        throw new NodeApiError(this.getNode(), error as JsonObject, {
          itemIndex,
        });
      }
    }
    return [output];
  }
}

/** One item's call: its request, paged when asked, as the items to output. */
async function run(
  this: IExecuteFunctions,
  operation: MeitoOperation,
  itemIndex: number,
): Promise<IDataObject[]> {
  const required: Record<string, unknown> = {};
  for (const field of operation.fields) {
    if (field.required) {
      required[field.name] = this.getNodeParameter(field.name, itemIndex);
    }
  }
  const additional = operation.fields.some((field) => !field.required)
    ? (this.getNodeParameter("additionalFields", itemIndex, {}) as Record<
        string,
        unknown
      >)
    : {};
  let parts: ReturnType<typeof requestParts>;
  try {
    parts = requestParts(operation, required, additional);
  } catch (error) {
    // A FieldError says which field to fix; anything else is the node's own fault.
    throw new NodeOperationError(this.getNode(), error as Error, { itemIndex });
  }

  if (operation.httpMethod !== "GET") {
    const options = this.getNodeParameter("options", itemIndex, {}) as {
      idempotencyKey?: string;
    };
    const key =
      options.idempotencyKey?.trim() ||
      derivedIdempotencyKey({
        executionId: this.getExecutionId(),
        nodeId: this.getNode().id,
        itemIndex,
        method: operation.httpMethod,
        path: operation.path,
        body: parts.body,
      });
    const body = await call.call(this, operation, itemIndex, {
      qs: parts.qs,
      body: parts.body,
      idempotencyKey: key,
    });
    return outputOf(operation, body);
  }

  if (!operation.paginated) {
    return outputOf(
      operation,
      await call.call(this, operation, itemIndex, { qs: parts.qs }),
    );
  }

  const returnAll = this.getNodeParameter("returnAll", itemIndex, false);
  const limit = returnAll
    ? Number.POSITIVE_INFINITY
    : Number(this.getNodeParameter("limit", itemIndex, DEFAULT_LIMIT));
  const pageLimit = operation.pageLimit ?? DEFAULT_LIMIT;
  const results: IDataObject[] = [];
  let cursor: string | undefined;
  do {
    const page = (await call.call(this, operation, itemIndex, {
      qs: {
        ...parts.qs,
        limit: Math.min(pageLimit, limit - results.length),
        ...(cursor ? { cursor } : {}),
      },
    })) as { data?: IDataObject[]; next_cursor?: string | null };
    results.push(...(page.data ?? []));
    cursor =
      typeof page.next_cursor === "string" ? page.next_cursor : undefined;
  } while (cursor && results.length < limit);
  return results.slice(0, limit);
}

/** One request to the API; a refused call becomes n8n's API error with Meito's code and hint. */
async function call(
  this: IExecuteFunctions,
  operation: MeitoOperation,
  itemIndex: number,
  request: { qs: IDataObject; body?: IDataObject; idempotencyKey?: string },
): Promise<IDataObject> {
  const options: IHttpRequestOptions = {
    method: operation.httpMethod as IHttpRequestMethods,
    url: `${API_URL}${operation.path}`,
    qs: request.qs,
    headers: {
      Accept: "application/json",
      "User-Agent": `meito-n8n/${VERSION}`,
      ...(request.idempotencyKey
        ? { "Idempotency-Key": request.idempotencyKey }
        : {}),
    },
    ...(request.body === undefined ? {} : { body: request.body }),
    json: true,
    returnFullResponse: true,
    ignoreHttpStatusErrors: true,
  };
  let response: IN8nHttpFullResponse;
  try {
    response = (await this.helpers.httpRequestWithAuthentication.call(
      this,
      CREDENTIAL,
      options,
    )) as IN8nHttpFullResponse;
  } catch (error) {
    throw new NodeApiError(this.getNode(), error as JsonObject, { itemIndex });
  }
  if (response.statusCode >= 400) {
    const { message, description } = errorText(
      response.statusCode,
      response.body,
    );
    const body = (
      response.body && typeof response.body === "object"
        ? response.body
        : { status: response.statusCode }
    ) as IDataObject;
    const refused = new NodeApiError(this.getNode(), body as JsonObject, {
      message,
      description,
      httpCode: String(response.statusCode),
      itemIndex,
    });
    refusals.set(refused, body);
    throw refused;
  }
  return (response.body ?? {}) as IDataObject;
}

/** The items an answer becomes: each entry of its `data` list, or the answer itself. */
function outputOf(operation: MeitoOperation, body: IDataObject): IDataObject[] {
  if (operation.splitsData && Array.isArray(body.data)) {
    return body.data as IDataObject[];
  }
  return [body];
}
