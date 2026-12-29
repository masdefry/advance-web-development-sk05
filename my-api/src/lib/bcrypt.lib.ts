import bcrypt from 'bcrypt';

const saltRounds = 10; 

export class Bcrypt{
    static async hashPassword(plainPassword: string){
        return await bcrypt.hash(plainPassword, saltRounds); 
    }
}