import type { ApiResponse } from "../types";
import { pattern } from "./response-pattern";

export const redirect = {
    multipleChoices(): ApiResponse {
        return pattern.response({
            success: true,
            status: 300,
            message: "multiple choices"
        });
    },

    movedPermanently(): ApiResponse {
        return pattern.response({
            success: true,
            status: 301,
            message: "moved permanently"
        });
    },

    found(): ApiResponse {
        return pattern.response({
            success: true,
            status: 302,
            message: "found"
        });
    },

    seeOther(): ApiResponse {
        return pattern.response({
            success: true,
            status: 303,
            message: "see other"
        });
    },

    notModified(): ApiResponse {
        return pattern.response({
            success: true,
            status: 304,
            message: "not modified"
        });
    },

    temporaryRedirect(): ApiResponse {
        return pattern.response({
            success: true,
            status: 307,
            message: "temporary redirect"
        });
    },

    permanentRedirect(): ApiResponse {
        return pattern.response({
            success: true,
            status: 308,
            message: "permanent redirect"
        });
    }
}
