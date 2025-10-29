import { createContext, useState } from "react";
import { ai, main } from "../confiq";
import { marked } from 'marked';

export const Context = createContext();

const CreateTextProvide = (props) => {
  const [input, setInput] = useState("");
  const [resentPrompt, setResentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const onSet = async (prompt) => {
    console.log("input--->,", input);
    try {
      setLoading(true);
      setResult("");
      setShowResult(true);
      setResentPrompt(input);
      const res = await main(input);
      const htmlContent = marked(res);
      const response1 = res.split("**");
      let newResponse;

      for (let i = 0; i < response1.length; i++) {
        if (i === 0 || i % 2 !== 2) {
          newResponse += response1[i];
        } else {
          newResponse += "<b>" + response1[i] + "<b/>";
        }
      }
      let response2 = newResponse.split("*").join("<br/>");
      let response3 = response2.split(" ");
      for(let i=0;i<response3.length;i++)
      {

      }
     
      setLoading(false);
      setInput("");
      console.log("--->,", res);
    } catch (err) {
      console.log(err);
    }
  };
  const contextData = {
    onSet,
    input,
    setInput,
    resentPrompt,
    setResentPrompt,
    prevPrompts,
    setPrevPrompts,
    showResult,
    setShowResult,
    loading,
    setLoading,
    result,
    setResult,
  };
  return (
    <Context.Provider value={contextData}>{props.children}</Context.Provider>
  );
};

export default CreateTextProvide;
