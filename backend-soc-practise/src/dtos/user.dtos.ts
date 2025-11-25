import { z } from 'zod';
import { User } from '../types/user.types';

export const CreateUserDTO = User.pick({id: true, username: true, email: true, name: true, age: true});
export type CreateUserDTO = z.infer<typeof CreateUserDTO>;

export const UpdateUserDTO = User.omit({ id: true });
export type UpdateUserDTO = z.infer<typeof UpdateUserDTO>;