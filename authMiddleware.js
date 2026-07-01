const jwt = require('jsonwebtoken')
function isLoggedIn(req,res,next){
    const token = req.headers.token;
    if(!token){res.json({message:"please signIn to access"});return;}
    let decoded;
    try{
        decoded = jwt.verify(token,'124124');
    }catch(err){console.log(err.message);}
    if(!decoded){res.json({message:'malformed token'});return;}
    req.username = decoded.username;
    next();
}
module.exports = {isLoggedIn}