import type { ApiResponse } from "../types";
import { pattern } from "./response-pattern";

export const serverError = {
    internalServerError(): ApiResponse {
        return pattern.response({
            success: false,
            status: 500,
            message: "internal server error"
        });
    },

    notImplemented(): ApiResponse {
        return pattern.response({
            success: false,
            status: 501,
            message: "not implemented"
        });
    },

    badGateway(): ApiResponse {
        return pattern.response({
            success: false,
            status: 502,
            message: "bad gateway"
        });
    },

    serviceUnavailable(): ApiResponse {
        return pattern.response({
            success: false,
            status: 503,
            message: "service unavailable"
        });
    },

    gatewayTimeout(): ApiResponse {
        return pattern.response({
            success: false,
            status: 504,
            message: "gateway timeout"
        });
    },

    httpVersionNotSupported(): ApiResponse {
        return pattern.response({
            success: false,
            status: 505,
            message: "http version not supported"
        });
    },

    variantAlsoNegotiates(): ApiResponse {
        return pattern.response({
            success: false,
            status: 506,
            message: "variant also negotiates"
        });
    },

    insufficientStorage(): ApiResponse {
        return pattern.response({
            success: false,
            status: 507,
            message: "insufficient storage"
        });
    },

    loopDetected(): ApiResponse {
        return pattern.response({
            success: false,
            status: 508,
            message: "loop detected"
        });
    },

    notExtended(): ApiResponse {
        return pattern.response({
            success: false,
            status: 510,
            message: "not extended"
        });
    },

    networkAuthenticationRequired(): ApiResponse {
        return pattern.response({
            success: false,
            status: 511,
            message: "network authentication required"
        });
    }
}
