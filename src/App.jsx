import React, { useState, useCallback, useEffect, useRef } from "react";

const App = () => {
  const [length, setLength] = useState(8);
  const [numberAllow, setNumberAllow] = useState(false);
  const [charLengthAllow, setCharaLengthAllow] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passWordGenarater = useCallback(() => {
    let pass = "";
    let string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllow) string += "12345678910";
    if (charLengthAllow) string += "!@#$%^&&*()_+";



    for (let i = 1; i <= length ; i++) {
      let Char = Math.floor(Math.random() * string.length + 1);
      pass += string.charAt(Char);
    }
    setPassword(pass);
  }, [length, numberAllow, charLengthAllow, setPassword]);



  const copyPasswordToClipBoard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0.99);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passWordGenarater();
  }, [length, numberAllow, charLengthAllow, setPassword]);

  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500 ">
      <h1 className="text-white text-center my-3">Password Generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4 ">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-1 px-3"
          placeholder="password"
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordToClipBoard}
          className="outline-none bg-blue-700 text-white px-3 py-0.5 "
        >
          copy
        </button>
      </div>
      <div className="flex text-sm gap-x-2">
        <div className="flex items-center gap-x-1">
          <input
            type="range"
            min={6}
            max={100}
            value={length}
            className="cursor-pointer"
           onChange={(e) => setLength(e.target.value)}
          />
          <label>Length {length} </label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={numberAllow}
            id="numberInput"
            onChange={() => {
              setNumberAllow((prev) => !prev);
            }}
          />
          <label htmlFor="numberInput">Numbers</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={charLengthAllow}
            id="characterInput"
            onChange={() => {
              setCharaLengthAllow((prev) => !prev);
            }}
          />
          <label htmlFor="characterInput">Char</label>
        </div>
      </div>
    </div>
  );
};

export default App;
