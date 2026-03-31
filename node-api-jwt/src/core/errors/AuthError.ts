import AppError from "./AppError";

export default class AuthError extends AppError {
    constructor(
        public readonly message: string, 
        public readonly statusCode: number = 400
    ) {
        super(message);
    }
}