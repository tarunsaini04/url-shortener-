const {getUser} = require("../service/auth");

async function restrictToLoggedInUserOnly(req,res,next){
    const userUid = req.cookies?.uuid;

    if(!userUid) return res.redirect('/login');
    const user = getUser(userUid);

    if(!user) return res.redirect('/login');

    req.user = user;
    next();
}

async function checkAuth(req,res,next){
    const token = req.cookies?.token;

    const user = getUser(token);

    req.user = user;
    next();
}

module.exports = {
    restrictToLoggedInUserOnly,
    checkAuth
};