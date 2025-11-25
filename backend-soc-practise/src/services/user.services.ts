import { UserRepository, IUserRepository } from "../repositories/user.repository";
import { User } from "../types/user.types";

let userRepository: IUserRepository = new UserRepository();

export class UserServices {

    createUser(data: User): User {
    const existing = userRepository.findById(data.id);
    if (existing) {
      throw new Error("User with this ID already exists");
    }
    const allUsers = userRepository.findAll();
    
    const existingEmail = allUsers.find(u => u.email === data.email);
    if (existingEmail) throw new Error("Email already exists");

    const existingUsername = allUsers.find(u => u.username === data.username);
    if (existingUsername) throw new Error("Username already exists");

    return userRepository.save(data);
  }
    
  getAllUsers(): User[] {
    return userRepository.findAll();
  }

  getUserById(id: string): User {
    const user = userRepository.findById(id);
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  }

  updateUser(id: string, data: Partial<User>): User {
    const existingUser = userRepository.findById(id);
    if (!existingUser) {
      throw new Error("User not found");
    }

    const updatedUser: User = { ...existingUser, ...data, id };
    const result = userRepository.update(id, updatedUser);

    if (!result) {
      throw new Error("Update failed");
    }

    return result;
  }

  deleteUser(id: string): void {
    const deleted = userRepository.delete(id);
    if (!deleted) {
      throw new Error("User not found");
    }
  }
}