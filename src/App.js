import React, { useState,useEffect } from 'react';
import CodeMirror from "@uiw/react-codemirror";
import { html as htmlLang } from "@codemirror/lang-html";
import { css as cssLang } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";

import "./App.css";
const App = () => {
 const [html, setHtml] = useState(localStorage.getItem("html") || "");
 const [css, setCss] = useState(localStorage.getItem("css") || "");
 const [js, setJs] = useState(localStorage.getItem("js") || "");
 const [srcDoc, setSrcDoc] = useState("");

 useEffect(()=>{
  localStorage.setItem("html",html);
 },[html]);

 useEffect(()=>{
  localStorage.setItem("css",css);
 },[css]);

 useEffect(()=>{
  localStorage.setItem("js",js);
 },[js]);
 
 


  const runCode = ()=>{
    const combined =` 
    <html>
      <head><style>${css}</style></head>
      <body>
        ${html}
        <script>${js}</script>
      </body>
    </html>
    `;
    setSrcDoc(combined);
  }
  return (
    <div className='App'>
      <h2 className='title'>Syntax Prophet's JS Code editor</h2>
      <div className='editors'>
        <CodeMirror
  value={html}
  height="150px"
  extensions={[htmlLang()]}   
  onChange={(value) => setHtml(value)}
  theme="dark"
  placeholder="Write HTML here..."
/>

<CodeMirror
  value={css}
  height="150px"
  extensions={[cssLang()]}   
  onChange={(value) => setCss(value)}
  theme="dark"
  placeholder="Write CSS here..."
/>
        <CodeMirror
          value={js}
          height="150px"
          extensions={[javascript()]}
          onChange={(value) => setJs(value)}
          theme="dark"
          placeholder="Write JavaScript here..."
        />
      </div>
      <button className='run-btn' onClick={runCode}>Run</button>
      <iframe
        srcDoc={srcDoc}
        title='Output'
        sandbox='allow-scripts'
        frameBorder="0"
        width="100%"
        height="300px"
      />
    </div>
  )
}

export default App
