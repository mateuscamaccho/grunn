import type { ApiResponse } from "../types"
import { pattern } from "./response-pattern"

export const success = {
    ok<T>(data: ApiResponse<T>): ApiResponse {
        return pattern.response({
            success: true,
            status: 200,
            data,
        })
    },

    created<T>(data: ApiResponse<T>): ApiResponse {
        return pattern.response({
            success: true,
            status: 201,
            data,
        })
    }, 

    accepted(): ApiResponse {
        return pattern.response({
            success: true,
            status: 202,
            message: "accepted"
        })
    },

    nonAuthoritativeInformation(): ApiResponse {
        return pattern.response({
            success: true,
            status: 203,
            message: "non-authoritative information"
        })
    },

    noContent(): ApiResponse {
        return pattern.response({
            success: true,
            status: 204
        })
    },

    resetContent(): ApiResponse {
        return pattern.response({
            success: true,
            status: 205,
            message: "reset content"
        })
    },

    partialContent<T>(data: ApiResponse<T>): ApiResponse {
        return pattern.response({
            success: true,
            status: 206,
            data,
        })
    },

    multiStatus(): ApiResponse {
        return pattern.response({
            success: true,
            status: 207,
            message: "multi-status"
        })
    },

    alreadyReported(): ApiResponse {
        return pattern.response({
            success: true,
            status: 208,
            message: "already reported"
        })
    },

    imUsed(): ApiResponse {
        return pattern.response({
            success: true,
            status: 226,
            message: "im used"
        })
    }

}