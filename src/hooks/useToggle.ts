import { useState } from "react";

const useToggle = (intialState: boolean): [boolean, () => void] => {
  const [state, setState] = useState<boolean>(intialState);
  const toggleState = () => {
    setState((pre) => !pre);
  };
  return [state, toggleState];
};

export { useToggle };
