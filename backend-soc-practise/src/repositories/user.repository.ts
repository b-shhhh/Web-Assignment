
import { User } from "../types/user.types";

let users: User[] = [
  { id: "user1", username: "john_doe", email: "john@example.com", name: "John Doe", age: 30 },
  { id: "user2", username: "jane_smith", email: "jane@example.com", name: "Jane Smith", age: 25 },
];

export interface IUserRepository {
    save(user: User): User;
    findAll(): User[];
    findById(id: string): User | undefined;
    update(id: string, data: User): User | null;
    delete(id: string): boolean;
}

export class UserRepository implements IUserRepository {

    save(user: User): User {
    users.push(user);
    return user;
  }
  
    findAll(): User[] {
    return users;
  }

  findById(id: string): User | undefined {
    return users.find(u => u.id === id);
  }

  update(id: string, data: User): User | null {
    const index = users.findIndex(u => u.id === id);

    if (index === -1) return null;

    users[index] = {
      ...users[index],
      ...data,
      id 
    };

    return users[index];
  }

  delete(id: string): boolean {
    const index = users.findIndex(u => u.id === id);

    if (index === -1) return false;

    users.splice(index, 1);
    return true;
  }
}