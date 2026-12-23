import type {
  IAuthenticateGeneric,
  Icon,
  ICredentialTestRequest,
  ICredentialType,
  INodeProperties,
} from "n8n-workflow";

/** A Meito API key, sent as a Bearer token; n8n tests it by listing the key's stores. */
export class MeitoApi implements ICredentialType {
  name = "meitoApi";

  displayName = "Meito API";

  icon: Icon = {
    light: "file:../icons/meito.svg",
    dark: "file:../icons/meito.dark.svg",
  };

  documentationUrl = "https://meito.dev/docs/n8n";

  properties: INodeProperties[] = [
    {
      displayName: "API Key",
      name: "apiKey",
      type: "string",
      typeOptions: { password: true },
      default: "",
      required: true,
      description:
        "Create a key on the Meito dashboard. Keys starting mk_test_ reach the sandbox's fake stores; keys starting mk_live_ reach your connected stores.",
    },
  ];

  authenticate: IAuthenticateGeneric = {
    type: "generic",
    properties: {
      headers: { Authorization: "=Bearer {{$credentials.apiKey}}" },
    },
  };

  test: ICredentialTestRequest = {
    request: {
      baseURL: "https://api.meito.dev",
      url: "/v1/stores",
      method: "GET",
    },
  };
}
