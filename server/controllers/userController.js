import sql from "../configs/db.js";

export const getUserCreations = async(req,res)=>{
    try {
        const {userId} = req.auth();

        const creations = await sql`SELECT * FROM creations WHERE user_id = ${userId} ORDER BY created_at DESC`;

        res.json({success: true, creations});
    } catch (error) {
        console.error(error);
        res.status(500).json({success: false, message: error.message});
    }
}

export const getPublishedCreations = async(req,res)=>{
    try {
        
        const creations = await sql`SELECT * FROM creations WHERE user_id = true ORDER BY created_at DESC`;

        res.json({success: true, creations});
    } catch (error) {
        console.error(error);
        res.status(500).json({success: false, message: error.message});
    }
}

export const toggleLikeCreation = async(req,res)=>{
    try {
        
        const {userId} = req.auth();
        const {id} = req.body;

        const [creation] = await sql`SELECT * FROM creations WHERE id = ${id}`;

        if(!creation){
            return res.status(404).json({success: false, message: "Creation not found"});
        }

        const currentLikes = creation.likes;
        const userIdStr = userId.toString();
        let updatedLikes;
        let meassage;

        if(currentLikes.includes(userIdStr)){
            updatedLikes = currentLikes.filter((user)=>user!==userIdStr);
            meassage = "Creation unliked";
        }else{
            updatedLikes = [...currentLikes, userIdStr];
            meassage = "Creation liked";
        }

        const formattedArray = `{${updatedLikes.json(',')}}`;

        await sql`UPDATE creations SET likes = ${formattedArray}::text[] WHERE id = ${id}`;

        res.json({success: true, meassage});
    } catch (error) {
        console.error(error);
        res.status(500).json({success: false, message: error.message});
    }
}