import { useState, useEffect, useRef } from 'react';

export default function VoiceCommand({ onCommand }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [lastCommand, setLastCommand] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [error, setError] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Check if speech recognition is supported
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsSupported(true);
      
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      const recognition = recognitionRef.current;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setError('');
        setTranscript('');
      };

      recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        const currentTranscript = interimTranscript || finalTranscript;
        setTranscript(currentTranscript);

        // Process commands immediately on interim results for instant response
        if (currentTranscript.length > 3) {
          const commandExecuted = processCommand(currentTranscript, true);
          if (commandExecuted) {
            setLastCommand(currentTranscript);
            // Stop listening after successful command
            setTimeout(() => {
              recognition.stop();
            }, 500);
          }
        }

        // Also process final results
        if (finalTranscript) {
          setLastCommand(finalTranscript);
          processCommand(finalTranscript, false);
        }
      };

      recognition.onerror = (event) => {
        setError(`Speech recognition error: ${event.error}`);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        setTimeout(() => setTranscript(''), 2000);
      };
    } else {
      setError('Speech recognition not supported in this browser');
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const processCommand = (command, isInterim = false) => {
    const lowerCommand = command.toLowerCase();
    
    // Enhanced room-specific commands
    const triggers = isInterim ? {
      // Room-specific lights
      livingRoomLights: ['living room light', 'living light'],
      bedroomLights: ['bedroom light', 'bed light'],
      kitchenLights: ['kitchen light'],
      bathroomLights: ['bathroom light'],
      officeLights: ['office light'],
      garageLights: ['garage light'],
      
      // General lights
      lightsOn: ['turn on', 'lights on', 'light on'],
      lightsOff: ['turn off', 'lights off', 'light off', 'all off'],
      
      // Room controls
      temperature: ['temperature', 'temp', 'degrees'],
      tv: ['tv', 'television'],
      fan: ['fan', 'ceiling fan'],
      coffee: ['coffee', 'coffee maker'],
      dishwasher: ['dishwasher', 'dishes'],
      
      // Scenarios
      morning: ['good morning', 'morning mode'],
      evening: ['welcome home', 'evening mode'],
      night: ['good night', 'night mode', 'bedtime'],
      movie: ['movie mode', 'movie night'],
      party: ['party mode', 'party time'],
      away: ['away mode', 'leaving'],
      
      // Security
      security: ['security', 'alarm'],
      garage: ['garage door', 'open garage', 'close garage']
    } : {
      livingRoomLights: ['turn on living room lights', 'living room lights on'],
      bedroomLights: ['turn on bedroom lights', 'bedroom lights on'],
      kitchenLights: ['turn on kitchen lights', 'kitchen lights on'],
      bathroomLights: ['turn on bathroom lights', 'bathroom lights on'],
      officeLights: ['turn on office lights', 'office lights on'],
      garageLights: ['turn on garage lights', 'garage lights on'],
      
      lightsOn: ['turn on lights', 'turn on all lights'],
      lightsOff: ['turn off lights', 'turn off all lights'],
      
      temperature: ['set temperature', 'change temperature'],
      tv: ['turn on tv', 'turn off tv'],
      fan: ['turn on fan', 'turn off fan'],
      coffee: ['start coffee maker', 'make coffee'],
      dishwasher: ['start dishwasher', 'run dishwasher'],
      
      morning: ['activate morning mode', 'good morning routine'],
      evening: ['activate evening mode', 'welcome home routine'],
      night: ['activate night mode', 'good night routine'],
      movie: ['activate movie mode', 'start movie night'],
      party: ['activate party mode', 'start party'],
      away: ['activate away mode', 'set away mode'],
      
      security: ['activate security', 'arm security'],
      garage: ['open garage door', 'close garage door']
    };

    // Room-specific light controls
    const roomLightCommands = {
      livingRoomLights: 'living_room',
      bedroomLights: 'bedroom',
      kitchenLights: 'kitchen',
      bathroomLights: 'bathroom',
      officeLights: 'office',
      garageLights: 'garage'
    };

    for (const [triggerKey, room] of Object.entries(roomLightCommands)) {
      if (triggers[triggerKey].some(trigger => lowerCommand.includes(trigger))) {
        const action = lowerCommand.includes('off') ? 'off' : 'on';
        onCommand({ type: 'room_lights', room, action });
        return true;
      }
    }

    // General lights
    if (triggers.lightsOn.some(trigger => lowerCommand.includes(trigger))) {
      onCommand({ type: 'lights', action: 'on', room: 'all' });
      return true;
    }
    
    if (triggers.lightsOff.some(trigger => lowerCommand.includes(trigger))) {
      onCommand({ type: 'lights', action: 'off', room: 'all' });
      return true;
    }
    
    // Temperature control
    const tempMatch = lowerCommand.match(/(?:set|temperature|temp).*?(\d+)/);
    if (tempMatch) {
      const temp = parseInt(tempMatch[1]);
      if (temp >= 16 && temp <= 30) {
        onCommand({ type: 'temperature', value: temp });
        return true;
      }
    }
    
    // Device controls
    if (triggers.tv.some(trigger => lowerCommand.includes(trigger))) {
      const action = lowerCommand.includes('off') ? 'off' : 'on';
      onCommand({ type: 'device', device: 'tv', action });
      return true;
    }
    
    if (triggers.fan.some(trigger => lowerCommand.includes(trigger))) {
      const action = lowerCommand.includes('off') ? 'off' : 'on';
      onCommand({ type: 'device', device: 'fan', action });
      return true;
    }
    
    if (triggers.coffee.some(trigger => lowerCommand.includes(trigger))) {
      onCommand({ type: 'device', device: 'coffee_maker', action: 'on' });
      return true;
    }
    
    if (triggers.dishwasher.some(trigger => lowerCommand.includes(trigger))) {
      onCommand({ type: 'device', device: 'dishwasher', action: 'on' });
      return true;
    }
    
    // Automation scenarios
    const scenarioCommands = {
      morning: 'morning',
      evening: 'evening', 
      night: 'night',
      movie: 'movie',
      party: 'party',
      away: 'away'
    };

    for (const [triggerKey, scenario] of Object.entries(scenarioCommands)) {
      if (triggers[triggerKey].some(trigger => lowerCommand.includes(trigger))) {
        onCommand({ type: 'scenario', name: scenario });
        return true;
      }
    }
    
    // Security and garage
    if (triggers.security.some(trigger => lowerCommand.includes(trigger))) {
      onCommand({ type: 'security', action: 'toggle' });
      return true;
    }
    
    if (triggers.garage.some(trigger => lowerCommand.includes(trigger))) {
      const action = lowerCommand.includes('close') ? 'close' : 'open';
      onCommand({ type: 'garage', action });
      return true;
    }
    
    return false;
  };

  const startListening = () => {
    if (!isSupported) {
      setError('Speech recognition not supported');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }

    try {
      recognitionRef.current?.start();
    } catch (error) {
      setError('Failed to start speech recognition');
      setIsListening(false);
    }
  };

  return (
    <div className="card-shape bg-white dark:bg-neutral-800 p-8 transform hover:scale-105 transition-all duration-500 border border-purple-100 dark:border-purple-900/20">
      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
        </svg>
        Voice Assistant
      </h3>

      <div className="text-center">
        {!isSupported ? (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-gray-400 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728" />
              </svg>
            </div>
            <p className="text-sm text-red-500">Speech recognition not supported in this browser</p>
            <p className="text-xs text-gray-500 mt-2">Try using Chrome, Edge, or Safari</p>
          </div>
        ) : (
          <>
            <button
              onClick={startListening}
              disabled={!isSupported}
              className={`button-shape relative w-24 h-24 flex items-center justify-center transition-all duration-300 ${
                isListening 
                  ? 'bg-gradient-to-br from-red-400 to-red-600 animate-pulse' 
                  : 'bg-gradient-to-br from-purple-500 to-purple-700 hover:from-purple-600 hover:to-purple-800 hover:scale-110'
              } text-white transform`}
            >
              <svg className="w-8 h-8 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              {isListening && (
                <div className="absolute inset-0 rounded-full bg-red-400/30 animate-ping"></div>
              )}
            </button>
            
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              {isListening ? 'Listening... Speak now!' : 'Click to start voice command'}
            </p>
          </>
        )}

        {transcript && (
          <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl border border-purple-200 dark:border-purple-800 animate-scaleIn">
            <p className="text-sm font-medium text-purple-700 dark:text-purple-300">
              "{transcript}"
            </p>
            <div className="mt-2 h-1 bg-purple-200 dark:bg-purple-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <p className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          </div>
        )}

        {lastCommand && !transcript && !error && (
          <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="text-xs text-green-600 dark:text-green-400">
              Last command: "{lastCommand}"
            </p>
          </div>
        )}
      </div>

      {isSupported && (
        <div className="mt-6 text-xs text-gray-500 dark:text-gray-400">
          <p className="font-medium mb-2">Try saying:</p>
          <ul className="space-y-1">
            <li>• "Turn on living room lights"</li>
            <li>• "Turn off all lights"</li>
            <li>• "Set temperature to 22 degrees"</li>
            <li>• "Activate security system"</li>
            <li>• "Good night mode"</li>
            <li>• "Welcome home"</li>
          </ul>
          <div className="mt-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-blue-600 dark:text-blue-400">
            <p className="text-xs">
              🎤 Make sure to allow microphone access when prompted
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
