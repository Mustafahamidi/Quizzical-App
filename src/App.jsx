import React from "react";
import Question from "./components/Question.jsx";
export default function App(){
  const [show, setShow] = React.useState(true)
  const [questions, setQuestions] = React.useState([])



  async function fetchData() {
    try {
      const res = await fetch("https://opentdb.com/api.php?amount=5&category=9&difficulty=medium&type=multiple")

      if(!res.ok){
        throw new Error(`HTTP Error Status: ${res.status}`)
      }

      const data = await res.json()
      setQuestions(data)

    } catch (error) {
      console.error(error)
    }
  }


  React.useEffect(() => {
    fetchData()
  },[])

  return(
    <main>
      {show && <div className="intro-page container">
        <h1 className="heading-one">Quizzical</h1>
        <p className="intro-page-text">Some description if needed</p>
        <button className="intro-page-btn" onClick={() => setShow(false)}>Start quiz</button>
      </div>}
       {!show && <Question questionsArray={questions.results}/>}
    </main>
  )
}