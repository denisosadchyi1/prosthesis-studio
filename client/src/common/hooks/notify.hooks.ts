import { useCallback } from "react";

export const useNotify = () => {
  return useCallback(text => {
    // console.log(text);
  }, [])
}