export interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data?: T;
    error?: {
        error: string;
        details?: any;
    };
    statusCode: number;
}