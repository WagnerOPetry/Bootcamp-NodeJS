import {Schema, model} from 'mongoose';

const UserSchema = new Schema({
    nome: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    passwordHash: {type: String, required: true},
    role: {type: String, enum: ['admin', 'user'], required: true, default: 'user'},
    active: {type: Boolean, default: true}
    
},{timestamps: true});

export const UserModel = model('User', UserSchema);