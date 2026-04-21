
export type Metal = {
  name: string;
  price: number;
  previousClose: number;
  previousOpen: number;
  timestamp: string;
};

export type HistoryPoint = {
  time: string;
  value: number;
};

export type RootStackParamList = {
  Dashboard: undefined;
  Details: { metal: Metal };
};
