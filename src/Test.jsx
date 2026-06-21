import { useRef, useState } from "react";
import "./test.css";
const Test = () => {
  const [words, setWords] = useState(["ass", "boobs", "thighs"]);
  const inputRef = useRef("");
  const wordsJoined = words.join(" ");
  const letters = wordsJoined.split();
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

      console.log("not equal");
      //არასწორად დაწერილი ასოს გაწითლება
      // console.log(inputIndex);
    }
    if (inputIndex > inputRef.current.value.length) {
      inputIndex--;
    }
    //console.log(inputIndex);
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
      {letters.map((letter) => (
        <li key={inputIndex}>{letter}</li>
      ))}
    </>
  );
};

export default Test;
