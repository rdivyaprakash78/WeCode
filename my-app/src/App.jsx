import "./App.css";
import Header from "./components/Header.jsx";
import ChatComponent from "./components/ChatComponent.jsx";
import CodePaneHeader from "./components/CodePaneHeader.jsx";
import CodeEditor from "./components/CodeEditor.jsx";
import TestCasePane from "./components/TestCasePane.jsx";
import { useState, useRef } from "react";

function App() {
  const leftRef = useRef(null);

  const handleMouseDown = (e) => {
    console.log("Mouse event listened");
    const startWidth = leftRef.current.offsetWidth;
    const startX = e.clientX;

    function handleMouseMove(e) {
      const newWidth = startWidth + (e.clientX - startX);
      console.log(`new width set to : ${newWidth}`);
      leftRef.current.style.width = `${newWidth}px`;
    }

    function handleMouseUp(e) {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    }

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <>
      <div className="main-canvas">
        <div className="top-header">
          <Header />
        </div>
        <div className="main-body">
          <div className="chat-component-pane" ref={leftRef}>
            <ChatComponent />
          </div>
          <div className="resizer" onMouseDown={handleMouseDown}></div>
          <div className="code-and-testcase-panes">
            <CodePaneHeader />
            <CodeEditor />
            <TestCasePane />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
