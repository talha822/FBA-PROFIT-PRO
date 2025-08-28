import { type User, type InsertUser, type Calculation, type InsertCalculation } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCalculation(id: string): Promise<Calculation | undefined>;
  getUserCalculations(userId: string): Promise<Calculation[]>;
  createCalculation(calculation: InsertCalculation & { userId?: string }): Promise<Calculation>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private calculations: Map<string, Calculation>;

  constructor() {
    this.users = new Map();
    this.calculations = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCalculation(id: string): Promise<Calculation | undefined> {
    return this.calculations.get(id);
  }

  async getUserCalculations(userId: string): Promise<Calculation[]> {
    return Array.from(this.calculations.values()).filter(
      (calc) => calc.userId === userId
    );
  }

  async createCalculation(calculation: InsertCalculation & { userId?: string; netProfit?: number; profitMargin?: number; roi?: number }): Promise<Calculation> {
    const id = randomUUID();
    const newCalculation: Calculation = {
      ...calculation,
      id,
      userId: calculation.userId || null,
      productName: calculation.productName || null,
      marketplace: calculation.marketplace || "US",
      shippingCost: calculation.shippingCost || 0,
      adCost: calculation.adCost || 0,
      prepCost: calculation.prepCost || 0,
      customsCost: calculation.customsCost || 0,
      otherCost: calculation.otherCost || 0,
      netProfit: calculation.netProfit || null,
      profitMargin: calculation.profitMargin || null,
      roi: calculation.roi || null,
      createdAt: new Date(),
    };
    this.calculations.set(id, newCalculation);
    return newCalculation;
  }
}

export const storage = new MemStorage();
