import { useState } from 'react'

export default function App() {

    const [currentInput, setCurrentInput] = useState ("")
    const [guesses, setGuesses] = useState ([])
    const [gameStatus, setGameStatus] = useState("playing")
    const secretWord = "SPEND"

  return <div>
      <h1>Wordle Game</h1>
      {
          guesses.map((guess, guessIndex) => {
              return (
                  <div key={guessIndex} style={{
                      display:"flex",
                  }}>
                      {
                          guess.split("").map((letter, index) => {
                              let backgroundColor = "";
                              if (letter === secretWord[index]) {
                                  backgroundColor = "green"
                              } else if (secretWord.includes(letter)) {
                                  backgroundColor = "yellow"
                              } else {
                                  backgroundColor = "red"
                              }
                              return (
                                  <div key={index} style={{
                                      display:"flex",
                                      justifyContent:"center",
                                      alignItems:"center",
                                      backgroundColor: backgroundColor,
                                      border:"1px black solid",
                                      margin: "5px",
                                      width:"40px",
                                      height:"40px"
                                  }}>{letter}</div>
                              )
                          })
                      }
                  </div>
              )
          })
      }
      <input value={currentInput} maxLength={5} onChange={(event) => {
      setCurrentInput(event.target.value.toUpperCase())
      }} />

      
      <button disabled={gameStatus !== "playing"} onClick={() => {

       if(currentInput.length !== 5) {
          return;
      }
      
      setGuesses([
          ...guesses, currentInput
      ])
      
      if(currentInput === secretWord){
          setGameStatus("won")
      }
      else if(guesses.length >= 4){
          setGameStatus("lost")
      }
     setCurrentInput("")
      }}>Enter</button>

      {
        gameStatus === "won" && <h1>You've won!</h1>
    }

     {
        gameStatus === "lost" && <h1>You've lost!</h1>
    }
  </div>
    
}
