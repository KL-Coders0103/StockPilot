export interface LoyaltyProgram {
  earnRate: number;
  redeemRate: number;
  minRedemption: number;
  expiryDays: number;
}

export interface LoyaltyTransaction {
  id: string;
  customerName: string;
  points: number;
  type: 'EARN' | 'REDEEM' | 'EXPIRE' | 'REVERSE';
  createdAt: string;
  reference?: string;
}