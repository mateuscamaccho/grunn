import type { ApiResponse } from "../types";
import { pattern } from "./response-pattern";

export const informational = {
    continue(): ApiResponse {
        return pattern.response({
            success: true,
            status: 100,
            message: "continue"
        });
    },

    switchingProtocols(): ApiResponse {
        return pattern.response({
            success: true,
            status: 101
        });
    },

    processing(): ApiResponse {
        return pattern.response({
            success: true,
            status: 102
        });
    },

    earlyHints(): ApiResponse {
        return pattern.response({
            success: true,
            status: 103
        })
    }
}

