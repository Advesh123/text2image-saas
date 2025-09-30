import jwt from 'jsonwebtoken'

const userAuth = async (req, res, next) => {
    // Accept token from multiple places for flexibility while testing:
    // 1) Authorization: Bearer <token>
    // 2) token header: token: <token>
    // 3) query param: ?token=<token>
    // 4) body: { token: '<token>' }
    const authHeader = req.headers['authorization'];
    const headerToken = req.headers['token'];
    const queryToken = req.query && req.query.token;
    const bodyToken = req.body && req.body.token;

    let token = null;
    if (authHeader && typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
        token = authHeader.split(' ')[1];
    } else if (headerToken) {
        token = headerToken;
    } else if (queryToken) {
        token = queryToken;
    } else if (bodyToken) {
        token = bodyToken;
    }

    if(!token){
        return res.json({success: false, message: 'Not Authorized. Login Again'});
    }

    try{
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

        if(tokenDecode && tokenDecode.id){
            if(!req.body) req.body = {};
            req.body.userId = tokenDecode.id;

            // Optional debug logging when TOKEN_DEBUG=1 in env
            if(process.env.TOKEN_DEBUG === '1'){
                console.log('Auth: token valid for userId=', tokenDecode.id);
            }
        }else{
            return res.json({success: false, message: 'Not Authorized. Login Again'});
        }
        next();
    }catch (error){
        // Provide a consistent error message to the client but log the full error server-side
        console.error('Auth error verifying token:', error);
        return res.json({success: false, message: 'Not Authorized. Login Again'});

    }
};

export default userAuth;