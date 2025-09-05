import React, { createContext, useState } from 'react';
import run from '../gemini';
export const dataContext = createContext();

function UserContext({ children }) {
  const [speaking, setSpeaking] = useState(false);
  const [prompt, setPrompt] = useState('Listening...');
  const [result, setResult] = useState(false);

  function speak(text) {
    if (window.speechSynthesis.speaking) {
      console.log('Speech synthesis is already speaking. Stopping it.');
      window.speechSynthesis.cancel();
    }

    // Create a new utterance
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.volume = 1; // Ensure the volume is set to max
    text_speak.pitch = 1;
    text_speak.rate = 1;
    text_speak.lang = 'en-GB';

    // Debug events
    text_speak.onstart = () => console.log('Speech synthesis started');
    text_speak.onend = () => console.log('Speech synthesis ended');
    text_speak.onerror = (error) =>
      console.error('Speech synthesis error:', error);

    // Speak the text
    window.speechSynthesis.speak(text_speak);
  }

  const response = async (prompt) => {
    try {
      let text = await run(prompt); // Fetch AI response
      let newText =
        text.replace('google', 'Mukul Kumar') &&
        text.replace('Google', 'Mukul Kumar');
      // Speak the AI response
      setPrompt(newText);
      speak(newText);
      setResult(true);
      setTimeout(() => {
        setSpeaking(false);
      }, 5000);
    } catch (error) {
      console.error('Error fetching AI response:', error);
    }
  };

  let speechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = new speechRecognition();
  recognition.lang = 'en-GB'; // Ensure consistent language
  recognition.interimResults = false; // Only process final results

  // Speech recognition result handler
  recognition.onresult = (e) => {
    let currentIndex = e.resultIndex;
    let transcript = e.results[currentIndex][0].transcript;
    setPrompt(transcript);

    // Pause recognition while processing response
    recognition.stop();
    takeCommand(transcript.toLowerCase());
  };

  function takeCommand(command) {
    if (command.includes('open') && command.includes('youtube')) {
      speak('opening youtube');
      setPrompt('opening youtube...');
      window.open('https://www.youtube.com', '_blank');
      setResult(true);
      setTimeout(() => {
        setSpeaking(false);
      }, 5000);
    } else if (command.includes('open') && command.includes('google')) {
      speak('opening google');
      setPrompt('opening google...');
      window.open('https://www.google.com', '_blank');
      setResult(true);
      setTimeout(() => {
        setSpeaking(false);
      }, 5000);
    } else if (command.includes('open') && command.includes('instagram')) {
      speak('opening instagram');
      setPrompt('opening instagram...');
      window.open('https://www.instagram.com', '_blank');
      setResult(true);
      setTimeout(() => {
        setSpeaking(false);
      }, 5000);
    } else if (command.includes('open') && command.includes('facebook')) {
      speak('opening facebook');
      setPrompt('opening facebook...');
      window.open('https://www.facebook.com', '_blank');
      setResult(true);
      setTimeout(() => {
        setSpeaking(false);
      }, 5000);
    } else if (command.includes('open') && command.includes('whatsapp')) {
      speak('opening whatsapp');
      setPrompt('opening whatsapp...');
      window.open('https://www.whatsapp.com', '_blank');
      setResult(true);
      setTimeout(() => {
        setSpeaking(false);
      }, 5000);
    } else if (command.includes('open') && command.includes('snapchat')) {
      speak('opening snapchat');
      setPrompt('opening snapchat...');
      window.open('https://www.snapchat.com', '_blank');
      setResult(true);
      setTimeout(() => {
        setSpeaking(false);
      }, 5000);
    } else if (command.includes('time')) {
      let time = new Date().toLocaleString(undefined, {
        hour: 'numeric',
        minute: 'numeric',
      });
      speak(time);
      setPrompt(time);
      setResult(true);
      setTimeout(() => {
        setSpeaking(false);
      }, 5000);
    } else if (command.includes('date')) {
      let date = new Date().toLocaleString(undefined, {
        day: 'numeric',
        month: 'short',
      });
      speak(date);
      setPrompt(date);
      setResult(true);
      setTimeout(() => {
        setSpeaking(false);
      }, 5000);
    } else {
      response(command);
    }
  }

  recognition.onstart = () => console.log('Speech recognition started');
  recognition.onend = () => console.log('Speech recognition ended');
  recognition.onerror = (error) =>
    console.error('Speech recognition error:', error);

  let value = {
    recognition,
    speaking,
    setSpeaking,
    prompt,
    setPrompt,
    result,
    setResult,
  };
  return (
    <div>
      <dataContext.Provider value={value}>{children} </dataContext.Provider>
    </div>
  );
}

export default UserContext;
