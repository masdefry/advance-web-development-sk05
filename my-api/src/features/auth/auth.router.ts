import Router from 'express'; 
import { AuthLoginController, AuthRegisterController } from './auth.controller';

export const AuthRouter = Router(); 

AuthRouter.post('/register', AuthRegisterController); 
AuthRouter.post('/login', AuthLoginController); 