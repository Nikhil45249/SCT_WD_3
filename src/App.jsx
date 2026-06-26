import React, { useState } from 'react'
// import Home from './Pages/Home'

const App = () => {
  const [quiz, setquiz] = useState(0)
  const [score, setscore] = useState(0)
  const [message, setMessage] = useState("");
  
  const quizData = [
    {
      question: "What is the capital of India?",
      options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
      answer: "Delhi"
    },
    {
      question: "Which language is used for styling web pages?",
      options: ["HTML", "CSS", "Python", "C++"],
      answer: "CSS"
    },
    {
      question: "Which tag is used to insert an image in HTML?",
      options: ["<img>", "<image>", "<src>", "<pic>"],
      answer: "<img>"
    },
    {
      question: "Which company developed React?",
      options: ["Google", "Microsoft", "Facebook", "Amazon"],
      answer: "Facebook"
    },
    {
      question: "Which hook is used for state in React?",
      options: ["useRef", "useEffect", "useState", "useContext"],
      answer: "useState"
    }
  ];
  function handleNext(){
    if(quiz<quizData.length -1){
      setquiz(quiz+1);
    }
  }
  function handleprevious(){
    if(quiz>0){
      setquiz(quiz-1);
    }
  }
  function checkanswer(option){
    if(option === quizData[quiz].answer){
      setscore(score+1);
      setMessage("✅ Correct!");
    }else{
      setMessage("❌ Wrong!");

    }


  }

  function resetquiz(){
    setMessage("")
    setscore(0)
    setquiz(0)
  }
  return (
    <div className='flex flex-col justify-between items-center  '>
      <h1 className='bg-pink-300 w-screen flex justify-center p-5 font-semibold text-2xl mb-5'><button onClick={resetquiz} className='hover:text-gray-500 active:scale-95'>Quiz App</button></h1>
      <div className='border-2 bg-amber-600 flex flex-col gap-10 p-10 rounded w-[350px] mb-5'>
        <h2 className='border bg-yellow-300 p-6 rounded font-semibold min-h-32 flex items-center justify-center text-center '>{quiz+1}.{quizData[quiz].question}</h2>
        <div className='grid grid-cols-2 gap-4'>
          <button onClick={()=>{checkanswer(quizData[quiz].options[0])}} className='border bg-pink-300 p-2 rounded active:scale-95'>{quizData[quiz].options[0]}</button>
          <button onClick={()=>{checkanswer(quizData[quiz].options[1])}} className='border bg-pink-300 p-2 rounded active:scale-95'>{quizData[quiz].options[1]}</button>
          <button onClick={()=>{checkanswer(quizData[quiz].options[2])}} className='border bg-pink-300 p-2 rounded active:scale-95'>{quizData[quiz].options[2]}</button>
          <button onClick={()=>{checkanswer(quizData[quiz].options[3])}} className='border bg-pink-300 p-2 rounded active:scale-95'>{quizData[quiz].options[3]}</button>
        </div>
        <div className='flex gap-5'>
          <button onClick={handleprevious}  className='border  py-1 rounded active:scale-95 bg-red-500 w-1/2'>Previous</button>
          <button onClick={handleNext} className='border py-1 px-1 rounded active:scale-95 bg-green-400 w-1/2'>Next</button>
        </div>
        <h1>Note:-To reset quiz click at [Quiz App] </h1>
      </div>
      {/* Score Card section  */}
      <div className='flex w-[250px] justify-between items-center flex-col gap-5 p-5 border-2 rounded text-xl h-30 bg-red-500'>
        <h2 className=''>
          Score :{score}
        </h2>
        <h2>
          {message}
        </h2>

      </div>


    </div>
  )
}

export default App