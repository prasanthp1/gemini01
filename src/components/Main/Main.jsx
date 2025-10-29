import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import "./Main.css";
import { Context } from "../../context/gemiContext";
const Main = () => {
  const {
    onSet,
    input,
    setInput,
    resentPrompt,
    setResentPrompt,
    prevPrompts,
    setPrevPrompts,
    showResult,
    setShowResult,
    loading,
    setLoading,
    result,
    setResult,
  } = useContext(Context);
  return (
    <div className="main">
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="" />
      </div>
      <div className="main-container">
        {!showResult ? (
          <>
            {" "}
            <div className="greet">
              <p>
                <span>Hello, Dev.</span>
              </p>
              <p>How can i help you today?</p>
            </div>
            <div className="cards">
              <div className="card">
                <p>Suggest beautiful place to see on an upcoming road trip</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card">
                <p>Briefly summarize this concept: urban planning</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card">
                <p>Brainstorm team bonding activity for our work retreat</p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div className="card">
                <p>Improve the readability of the following code</p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="result">
              <div className="result-title">
                <img src={assets.user_icon} alt="" />
                <p>{resentPrompt}</p>
              </div>
              <div className="result-data">
                {loading ? (
                  <>
                    <div className="loader">
                      {" "}
                      <hr />
                      <hr />
                      <hr />
                    </div>
                  </>
                ) : (
                  <>
                    <img src={assets.gemini_icon} alt="" />
                <p dangerouslySetInnerHTML={{ __html: result }}></p>
                    
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>
      <div className="main-bottom">
        <div className="search-box">
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder="Enter a prompt here"
          />
          <div>
            <img src={assets.gallery_icon} alt="" />
            <img src={assets.mic_icon} alt="" />
            <img onClick={() => onSet()} src={assets.send_icon} alt="" />
          </div>
        </div>
        <div className="bottom-info">
          <p>Gemini may display inaccurate info, so double-check it</p>
        </div>
      </div>
    </div>
  );
};

export default Main;
