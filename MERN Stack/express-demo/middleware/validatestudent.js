const validatestudent=(req,res,next)=>
{
    const {name,age,course}=req.body;
    if(!name || !age || !course)
    {
        return res.status(400).json (
            {
                message:"All fields are required"
            }
        );
    }

    if(typeof name !== "string" || typeof age !== "number" || typeof course !== "string")

    next();
}