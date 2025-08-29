import { useState ,useEffect} from 'react'
import './App.css'
import "prismjs/themes/prism-tomorrow.css";
import Editor from 'react-simple-code-editor';
import prism from 'prismjs';

import markdown from 'react-markdown';

import axios from 'axios';
import Markdown from 'react-markdown';

function App() {

  const [code, setCode] = useState(`function sum(a, b) {
  return a + b;
}`)

const [review, setReview] = useState("")

  useEffect(() => {
    prism.highlightAll();
  }, []);


  async function reviewCode() {
    console.log("Reviewing code:", code);
   const response= await axios.post('http://localhost:8000/ai/get-review', { code })


  
   setReview(response.data)




  }
  return (
    <>
      <h2 >Write your code and review with AI</h2>
      <main>
      
        <div className="left">
         
          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => prism.highlight(code, prism.languages.js, 'js')}
              padding={10}
              className="editor"
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 12,
                border: '1px solid #ddd',
                borderRadius: '5px',
                height:'100%',
                width:'100%',
                
              }}
            />
          </div>
          <div onClick={reviewCode}
           className="review">
           Review code
          </div>
        </div>

        <div className="right">

         <Markdown>{review}</Markdown>
          {/* Right content here */}
        </div>
      </main>
    </>
  )
}

function sum(a, b) {
  return a + b;
}
export default App;
