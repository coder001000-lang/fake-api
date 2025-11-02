export interface ApiKeyResponse {
    success: boolean
    data?: {
        apiKey: string
        createdAt: string
    }
    error?: string
}