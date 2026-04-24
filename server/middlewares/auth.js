import { clerkClient } from "@clerk/express";
export const auth = async (req, res, next) => {
    try {
        const { userId } = await req.auth();

        if (!userId) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const user = await clerkClient.users.getUser(userId);
        const hasPremiumPlan = user.publicMetadata?.plan === "premium";
    

        if (!hasPremiumPlan && user.publicMetadata?.free_usage !== undefined) {
            req.free_usage = user.publicMetadata?.free_usage;
        } else {
            await clerkClient.users.updateUserMetadata(userId, {
                publicMetadata: {
                    ...user.publicMetadata,
                    free_usage: 0
                }
            })
            req.free_usage = 0; 
        }
        req.plan = hasPremiumPlan ? 'premium' : 'free';
        next();
    } catch (err) {
        res.status(401).json({ success: false, message: err.message });
    }
}