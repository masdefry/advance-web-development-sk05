import { Request, Response } from "express";
import { AuthRegisterService } from "./auth.service";

export async function AuthRegisterController(req: Request, res: Response){
    const {email, password} = req.body; 

    await AuthRegisterService({email, password}); 

    res.status(201).send({
        success: true, 
        message: 'User registered successfully', 
        data: {}
    }); 
}

export async function AuthLoginController(){}