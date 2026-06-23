export type DestinationAccount = {
  id: string;
  name: string;
  institution: string;
  lastFour: string;
  icon: "savings" | "bank" | "card";
};

export type WithdrawPreset = "25" | "50" | "all" | null;
