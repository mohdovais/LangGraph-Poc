import type { OAuthClientProvider } from "@modelcontextprotocol/sdk/client/auth.js";
import type {
    AuthorizationServerMetadata,
    OAuthClientInformation,
    OAuthClientInformationFull,
    OAuthTokens,
} from "@modelcontextprotocol/sdk/shared/auth.js";

class CustomOAuthClientProvider implements OAuthClientProvider {
    get redirectUrl(): string | URL {
        throw new Error("Method not implemented.");
    }
    get clientMetadata(): {
        redirect_uris: string[];
        jwks_uri?: string | undefined;
        scope?: string | undefined;
        token_endpoint_auth_method?: string | undefined;
        grant_types?: string[] | undefined;
        response_types?: string[] | undefined;
        client_name?: string | undefined;
        client_uri?: string | undefined;
        logo_uri?: string | undefined;
        contacts?: string[] | undefined;
        tos_uri?: string | undefined;
        policy_uri?: string | undefined;
        jwks?: any;
        software_id?: string | undefined;
        software_version?: string | undefined;
        software_statement?: string | undefined;
    } {
        throw new Error("Method not implemented.");
    }
    state?(): string | Promise<string> {
        throw new Error("Method not implemented.");
    }
    clientInformation():
        | OAuthClientInformation
        | undefined
        | Promise<OAuthClientInformation | undefined> {
        throw new Error("Method not implemented.");
    }
    saveClientInformation?(
        clientInformation: OAuthClientInformationFull,
    ): void | Promise<void> {
        throw new Error("Method not implemented.");
    }
    tokens(): OAuthTokens | undefined | Promise<OAuthTokens | undefined> {
        throw new Error("Method not implemented.");
    }
    saveTokens(tokens: OAuthTokens): void | Promise<void> {
        throw new Error("Method not implemented.");
    }
    redirectToAuthorization(authorizationUrl: URL): void | Promise<void> {
        throw new Error("Method not implemented.");
    }
    saveCodeVerifier(codeVerifier: string): void | Promise<void> {
        throw new Error("Method not implemented.");
    }
    codeVerifier(): string | Promise<string> {
        throw new Error("Method not implemented.");
    }
    addClientAuthentication?(
        headers: Headers,
        params: URLSearchParams,
        url: string | URL,
        metadata?: AuthorizationServerMetadata,
    ): void | Promise<void> {
        throw new Error("Method not implemented.");
    }
    validateResourceURL?(
        serverUrl: string | URL,
        resource?: string,
    ): Promise<URL | undefined> {
        throw new Error("Method not implemented.");
    }
    invalidateCredentials?(
        scope: "all" | "client" | "tokens" | "verifier",
    ): void | Promise<void> {
        throw new Error("Method not implemented.");
    }
}

export { CustomOAuthClientProvider };
