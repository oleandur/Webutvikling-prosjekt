// common/errors.ts
import { GraphQLError, type GraphQLFormattedError } from "graphql";

export class DomainError extends Error {
  code: string;
  status: number | undefined;

  constructor(message: string, code = "BAD_REQUEST", status?: number) {
    super(message);
    this.code = code;
    if (status !== undefined) {
      this.status = status;
    }
  }
}

export class AuthError extends DomainError {
  constructor(message = "Krever innlogging") {
    super(message, "UNAUTHENTICATED", 401);
  }
}

export class ForbiddenError extends DomainError {
  constructor(message = "Ikke tilgang") {
    super(message, "FORBIDDEN", 403);
  }
}

export class NotFoundError extends DomainError {
  constructor(message = "Ikke funnet") {
    super(message, "NOT_FOUND", 404);
  }
}

/** Pakk domenefeil/internfeil som GraphQLError med extensions */
export function toGraphQLError(err: unknown): GraphQLError {
  if (err instanceof GraphQLError) return err;

  if (err instanceof DomainError) {
    const extensions: Record<string, unknown> = { code: err.code };
    if (typeof err.status === "number") {
      extensions.http = { status: err.status };
    }
    return new GraphQLError(err.message, { extensions });
  }

  // Skjul internfeil-detaljer
  return new GraphQLError("Uventet feil", {
    extensions: { code: "INTERNAL_SERVER_ERROR" },
  });
}

/**
 * Apollo Server v4: formatError(formattedError, error) -> GraphQLFormattedError
 * Skjuler detaljer ved interne feil, lar domenefeil passere.
 */
export function formatError(
  formattedError: GraphQLFormattedError,
  _rawError: unknown
): GraphQLFormattedError {
  const code = formattedError.extensions?.["code"];

  if (!code || code === "INTERNAL_SERVER_ERROR") {
    return {
      message: "Uventet feil",
      ...(formattedError.locations
        ? { locations: formattedError.locations }
        : {}),
      ...(formattedError.path ? { path: formattedError.path } : {}),
      extensions: { code: "INTERNAL_SERVER_ERROR" },
    };
  }

  return formattedError;
}
