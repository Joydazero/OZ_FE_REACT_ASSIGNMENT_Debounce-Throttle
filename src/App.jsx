import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [debounceInput, setDebounceInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect( () => {
    const timer = setTimeout( ()=> {
      setDebouncedQuery(debounceInput);
        console.log(" Debounce 실행:", debounceInput);
    },1000);
    return () => clearTimeout(timer)
   },[debounceInput])

  const [throttleInput, setThrottleInput] = useState("");
  const [throttleQuery, setThrottleQuery] = useState("");
  const time = useRef(new Date())

  useEffect( () =>{
    const newTime = new Date()
    const thTimer = setTimeout( () =>{      
      setThrottleQuery(throttleInput);
      time.current = new Date();      
    },1000 - (newTime - time.current ));
    return() => clearTimeout(thTimer)
  },[throttleInput]);

  // const handleChange = (event) => {
  //   setQuery(event.target.value);
  //   console.log("검색 쿼리:", event.target.value);
  // };



  return (
    <div className="container">
      <h1>
        debounce와 throttle을
        <br />
        이용한 검색
      </h1>
      <div>
        <h2>Debounce</h2>
        <input
          type="text"
          placeholder="Debounce를 이용한 검색..."
          onChange={(e) => setDebounceInput(e.target.value)}
        />
        <p>{debouncedQuery}</p>
      </div>
      <div>
        <h2>Throttle</h2>
        <input
          type="text"
          placeholder="Throttle을 이용한 검색..."
          onChange={(e) => setThrottleInput(e.target.value)}
        />
        <p>{throttleQuery}</p>
      </div>
    </div>
  );
}

export default App;
