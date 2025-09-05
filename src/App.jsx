import React, { useContext } from 'react';
import './App.css';
import img from './assets/ai.png';
import speakImg from './assets/speak.gif';
import aiVoice from './assets/aiVoice.gif';
import { FaMicrophoneAlt } from 'react-icons/fa';
import { dataContext } from './context/UserContext';

const App = () => {
  let {
    recognition,
    speaking,
    setSpeaking,
    prompt,
    result,
    setResult,
    setPrompt,
  } = useContext(dataContext);
  return (
    <div className='main'>
      <img src={img} alt='' id='model' />
      <p>Hello, I'm Sonic, Your Advance Virtual Assistant</p>
      {!speaking ? (
        <button
          onClick={() => {
            setPrompt('listening...');
            setSpeaking(true);
            setResult(false);
            recognition.start();
          }}
        >
          Click Here <FaMicrophoneAlt />
        </button>
      ) : (
        <div className='aiResponse'>
          {!result ? (
            <img src={speakImg} alt='' id='speakImg' />
          ) : (
            <img src={aiVoice} alt='' id='aiVoice' />
          )}

          <p id='request-text'>{prompt}</p>
        </div>
      )}
    </div>
  );
};

export default App;
