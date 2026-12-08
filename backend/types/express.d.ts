import "express"

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                name: String;
                email: String
            }
        }
    }
}

export {}