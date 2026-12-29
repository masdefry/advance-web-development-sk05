import { SignOptions } from "jsonwebtoken";
import jwt from 'jsonwebtoken'; 

export class JSONWebToken{
    static create(payload: any, options: SignOptions){
        return jwt.sign(payload, 'JCWDAHSK005@purwadhikaSchool', options); 
    }
}