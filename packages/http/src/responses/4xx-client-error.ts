import type { ApiResponse } from "../types";
import { pattern } from "./response-pattern";

export const clientError = {
    badRequest(): ApiResponse {
        return pattern.response({
            success: false,
            status: 400,
            message: "bad request"
        });
    },

    unauthorized(): ApiResponse {
        return pattern.response({
            success: false,
            status: 401,
            message: "unauthorized"
        });
    },

    paymentRequired(): ApiResponse {
        return pattern.response({
            success: false,
            status: 402,
            message: "payment required"
        });
    },

    forbidden(): ApiResponse {
        return pattern.response({
            success: false,
            status: 403,
            message: "forbidden"
        });
    },

    notFound(): ApiResponse {
        return pattern.response({
            success: false,
            status: 404,
            message: "not found"
        });
    },

    methodNotAllowed(): ApiResponse {
        return pattern.response({
            success: false,
            status: 405,
            message: "method not allowed"
        });
    },

    notAcceptable(): ApiResponse {
        return pattern.response({
            success: false,
            status: 406,
            message: "not acceptable"
        });
    },

    proxyAuthenticationRequired(): ApiResponse {
        return pattern.response({
            success: false,
            status: 407,
            message: "proxy authentication required"
        });
    },

    requestTimeout(): ApiResponse {
        return pattern.response({
            success: false,
            status: 408,
            message: "request timeout"
        });
    },

    conflict(): ApiResponse {
        return pattern.response({
            success: false,
            status: 409,
            message: "conflict"
        });
    },

    gone(): ApiResponse {
        return pattern.response({
            success: false,
            status: 410,
            message: "gone"
        });
    },

    lengthRequired(): ApiResponse {
        return pattern.response({
            success: false,
            status: 411,
            message: "length required"
        });
    },

    preconditionFailed(): ApiResponse {
        return pattern.response({
            success: false,
            status: 412,
            message: "precondition failed"
        });
    },

    payloadTooLarge(): ApiResponse {
        return pattern.response({
            success: false,
            status: 413,
            message: "payload too large"
        });
    },

    uriTooLong(): ApiResponse {
        return pattern.response({
            success: false,
            status: 414,
            message: "uri too long"
        });
    },

    unsupportedMediaType(): ApiResponse {
        return pattern.response({
            success: false,
            status: 415,
            message: "unsupported media type"
        });
    },

    rangeNotSatisfiable(): ApiResponse {
        return pattern.response({
            success: false,
            status: 416,
            message: "range not satisfiable"
        });
    },

    expectationFailed(): ApiResponse {
        return pattern.response({
            success: false,
            status: 417,
            message: "expectation failed"
        });
    },

    imATeapot(): ApiResponse {
        return pattern.response({
            success: false,
            status: 418,
            message: "i'm a teapot"
        });
    },

    misdirectedRequest(): ApiResponse {
        return pattern.response({
            success: false,
            status: 421,
            message: "misdirected request"
        });
    },

    unprocessableEntity(): ApiResponse {
        return pattern.response({
            success: false,
            status: 422,
            message: "unprocessable entity"
        });
    },

    locked(): ApiResponse {
        return pattern.response({
            success: false,
            status: 423,
            message: "locked"
        });
    },

    failedDependency(): ApiResponse {
        return pattern.response({
            success: false,
            status: 424,
            message: "failed dependency"
        });
    },

    tooEarly(): ApiResponse {
        return pattern.response({
            success: false,
            status: 425,
            message: "too early"
        });
    },

    upgradeRequired(): ApiResponse {
        return pattern.response({
            success: false,
            status: 426,
            message: "upgrade required"
        });
    },

    preconditionRequired(): ApiResponse {
        return pattern.response({
            success: false,
            status: 428,
            message: "precondition required"
        });
    },

    tooManyRequests(): ApiResponse {
        return pattern.response({
            success: false,
            status: 429,
            message: "too many requests"
        });
    },

    requestHeaderFieldsTooLarge(): ApiResponse {
        return pattern.response({
            success: false,
            status: 431,
            message: "request header fields too large"
        });
    },

    unavailableForLegalReasons(): ApiResponse {
        return pattern.response({
            success: false,
            status: 451,
            message: "unavailable for legal reasons"
        });
    }
}
