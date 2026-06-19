export interface ApiResponse<T = unknown> {
    success: boolean;
    status: number;
    message?: string;
    data?: T;
    errors?: ApiError;
} 

export interface ApiError {
    field?: string;
    message: string;
}