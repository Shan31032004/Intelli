import { Children, createContext, useState } from "react";

export const QuesContext = createContext();

export const QuestProvide = ({ Children }) => {
  const [question, setQuestion] = useState("");
  return (
    <div>
      <QuesContext.Provider
        value={{ question, setQuestion }} 
      ></QuesContext.Provider>
      {Children}
    </div>
  );
};
