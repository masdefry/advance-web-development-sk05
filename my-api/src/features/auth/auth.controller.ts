import { Request, Response } from "express";
import { AuthLoginService, AuthRegisterService } from "./auth.service";

export async function AuthRegisterController(req: Request, res: Response){
    const {email, password} = req.body; 

    await AuthRegisterService({email, password}); 

    res.status(201).send({
        success: true, 
        message: 'User registered successfully', 
        data: {}
    }); 
}

export async function AuthLoginController(req: Request, res: Response){
    const {email, password} = req.body 

    const {token, userWithoutPassword} = await AuthLoginService({email, password}); 

    res.cookie('token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
    });

    res.status(200).json({
        success: true, 
        message: 'User logged in successfully', 
        data: userWithoutPassword
    })
}

// Cookie + HTTP ONLY -> XSS Attack