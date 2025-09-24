import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import dotenv from 'dotenv';
import { User } from './models/User';

dotenv.config();

const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) throw new Error('MONGODB_URI no definido en .env');

mongoose.connect(mongoUri)
    .then(() => console.log('MongoDB conectado'))
    .catch(err => {
        console.error('Error conectando a MongoDB:', err);
        process.exit(1);
    });

async function createBot() {
    try {
        const existing = await User.findOne({ email: 'bot@jasai.com' });
        if (existing && typeof existing._id !== 'undefined') {
            console.log('El usuario bot ya existe:', (existing._id as mongoose.Types.ObjectId).toString());
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash('botpassword123', 10);

        const botUser = await User.create({
            name: 'Bot',
            email: 'bot@jasai.com',
            password: hashedPassword,
            role: 'bot',
            phone: '+520000000000',
        });

        if (!botUser._id || !botUser.email || !botUser.role) {
            console.error('botUser incompleto:', botUser);
            process.exit(1);
        }

        console.log('Usuario bot creado:', botUser._id.toString());

        const secret: jwt.Secret = process.env.JWT_SECRET!;
        const options: SignOptions = { expiresIn: (process.env.JWT_EXPIRE || '30d') as SignOptions['expiresIn'] };

        const token = jwt.sign(
            {
                id: botUser._id.toString(),
                email: botUser.email,
                role: botUser.role
            },
            secret,
            options
        );

        console.log('JWT del bot:', token);
        process.exit(0);

    } catch (err: any) {
        console.error('Error creando usuario bot:', err.message || err);
        process.exit(1);
    }
}

createBot();
