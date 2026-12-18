import { createContext } from "react";
import { type State } from "./models";

export const initialState: State = {
  categories: [],
};

export const StateContext = createContext<State>(initialState);
