import { useRef, useState } from "react";
import "./test.css";
const Test = () => {
  const [words, setWords] = useState(["ass", "boobs", "thighs"]);
  const inputRef = useRef("");
  const wordsJoined = words.join(" ");
  let inputIndex = 0;

  const onInputChange = (input, wordsParam) => {
    // console.log(input[inputIndex]);
    // console.log(wordsParam[inputIndex]);
    if (input[inputIndex] == wordsParam[inputIndex]) {
      console.log("equal");
      inputIndex++;
      // console.log(inputIndex);
    } else {
      inputIndex++;
      //არასწორად დაწერილი ასოს გაწითლება
      console.log("not equal");
      // console.log(inputIndex);
    }
    // console.log(inputIndex);
  };

  return (
    <>
      <input
        className="input-text"
        type="text"
        placeholder={words}
        ref={inputRef}
        onChange={() => onInputChange(inputRef.current.value, wordsJoined)}
      />
    </>
  );
};

export default Test;
