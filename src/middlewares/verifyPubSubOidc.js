import { OAuth2Client } from "google-auth-library"

const authClient = new OAuth2Client();

export const verifyPubSubOidc = async (req, res, next) => {
    if(process.env.PUBSUB_VERIFY_OIDC !== "true") return next();

    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({
            success: false,
            message: "Unauthorized: No token provided"
        })
    }

    const tokenString = authHeader.split(" ")[1]

    try {
        const ticket = await authClient.verifyIdToken({ idToken: tokenString, audience: process.env.PUBSUB_AUDIENCE })

        const payload = ticket.getPayload();

        if(!payload?.email_verified || payload.email !== process.env.PUBSUB_SERVICE_ACCOUNT_EMAIL){
            return res.status(403).json({
                success: false,
                message: "Forbidden: You are not allowed to this route"
            })
        }

        next();
    } catch (error) {
        console.error("Google PubSubOidc verification failed", error.message)
        return res.status(401).json({
            success: false,
            message: "OIDC token is invalid or expired",
            error: error.message
        });
    }
}