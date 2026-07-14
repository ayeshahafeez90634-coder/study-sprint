import { useState, useEffect } from "react";


function useTheme() {

  const [dark, setDark] = useState(false);


  useEffect(() => {

    if (dark) {
      document.body.classList.add("dark");
    } 
    else {
      document.body.classList.remove("dark");
    }

  }, [dark]);


  return {
    dark,
    setDark
  };

}


export default useTheme;