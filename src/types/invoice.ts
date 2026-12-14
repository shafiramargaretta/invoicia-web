export type Invoice = {
  id: string;
  customer: string;
  email: string;
  date: string;
  amount: number;
  status: "Paid" | "Pending" | "Overdue";
};
