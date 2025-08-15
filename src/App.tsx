import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

function App() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState<any>(null);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = true;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript + ' ';
          }
        }
        if (finalTranscript) {
          setTranscript(prev => prev + finalTranscript);
        }
      };

      recognitionInstance.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    } else {
      setIsSupported(false);
    }
  }, []);

  const startListening = () => {
    if (recognition) {
      recognition.start();
      setIsListening(true);
    }
  };

  const stopListening = () => {
    if (recognition) {
      recognition.stop();
      setIsListening(false);
    }
  };

  const clearTranscript = () => {
    setTranscript('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-3xl md:text-4xl font-bold text-red-600 text-center mb-2">
            YRL COLLEGE OF ARTS AND SCIENCE TECHNOLOGY
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-green-600 text-center italic mb-4">
            SAMALKOT
          </h2>
          
          {/* College Logo Placeholder */}
          <div className="flex justify-center mb-4">
            <div className="w-72 h-48 bg-gradient-to-br from-red-100 to-green-100 rounded-lg shadow-lg flex items-center justify-center border-2 border-gray-200">
              <div className="text-center">
                <Volume2 className="w-16 h-16 text-blue-600 mx-auto mb-2" />
                <img src={'https://yrldegreecollege.com/assets/images/logo1.jpg'} alt="kjsbjjc" />
                {/* <p className="text-sm font-semibold text-gray-700">YRL COLLEGE LOGO</p> */}
              </div>
            </div>
          </div>
          
          <h3 className="text-2xl md:text-3xl font-bold text-blue-600 text-center">
            YRL VOICE RECOGNITION SYSTEM
          </h3>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {!isSupported ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center">
            <p className="font-semibold">Speech Recognition Not Supported</p>
            <p>Your browser doesn't support speech recognition. Please use Chrome, Edge, or Safari.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Status Card */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-purple-900 mb-6 italic">
                  {isListening ? 'Listening... Please speak clearly' : transcript ? 'You said:' : 'Please say something...'}
                </h2>
                
                {/* Microphone Button */}
                <div className="mb-6">
                  <button
                    onClick={isListening ? stopListening : startListening}
                    className={`relative inline-flex items-center justify-center w-20 h-20 rounded-full text-white font-semibold transition-all duration-300 transform hover:scale-110 ${
                      isListening 
                        ? 'bg-red-500 hover:bg-red-600 animate-pulse shadow-lg shadow-red-200' 
                        : 'bg-green-500 hover:bg-green-600 shadow-lg shadow-green-200'
                    }`}
                  >
                    {isListening ? (
                      <MicOff className="w-8 h-8" />
                    ) : (
                      <Mic className="w-8 h-8" />
                    )}
                  </button>
                </div>
                
                <p className="text-gray-600 mb-4">
                  {isListening ? 'Click to stop recording' : 'Click the microphone to start recording'}
                </p>
                
                {/* Audio Visualization */}
                {isListening && (
                  <div className="flex justify-center items-center space-x-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`bg-blue-500 rounded-full animate-bounce`}
                        style={{
                          width: '6px',
                          height: `${20 + Math.random() * 20}px`,
                          animationDelay: `${i * 0.1}s`,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Transcript Display */}
            {transcript && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">Speech Recognition Result:</h3>
                  <button
                    onClick={clearTranscript}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
                  >
                    Clear
                  </button>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-blue-500">
                  <p className="text-lg text-gray-800 leading-relaxed">
                    {transcript || 'No speech detected yet...'}
                  </p>
                </div>
              </div>
            )}

            {/* Instructions */}
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h4 className="text-lg font-semibold text-blue-800 mb-3">How to use:</h4>
              <ul className="space-y-2 text-blue-700">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  Click the green microphone button to start recording
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  Speak clearly and at a normal pace
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  Click the red button to stop recording
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  Your speech will be converted to text in real-time
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center">
          <p className="text-gray-600">
            © 2025 YRL College of Arts and Science Technology, Samalkot
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Advanced Voice Recognition System
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;