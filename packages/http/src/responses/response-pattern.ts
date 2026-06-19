import type { ApiResponse } from "../types";

export const pattern = {
    response<T>(response: ApiResponse<T>): ApiResponse<T> {
        return response;
    }
};