import jwt from "jsonwebtoken";

const authMiddleware=(req,res,next)=>{
    try{
        const token=req.cookies.token;

        if(!token){
            return res.status(401).json({
                success:false,
                message:"Please login first"
            })
        }

        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET
        )
        console.log(decoded);

        req.user=decoded;
        next();
    }catch(err){
        return res.status(401).json({
            success:false,
            message:"Invalid or expired token"
        })
    }
}

export default authMiddleware;