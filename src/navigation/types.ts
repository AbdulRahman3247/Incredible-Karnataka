export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

export type TabParamList = {
  Explore: undefined;
  Map: undefined;
  Stories: undefined;
  Saved: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  AuthStack: undefined;
  MainTabs: undefined;
  PlaceDetail: {
    placeId: string;
  };
};

export type WebStackParamList = {
  Home: undefined;
  Discover: undefined;
  Locations: undefined;
  Stories: undefined;
  Map: undefined;
  About: undefined;
};
