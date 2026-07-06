import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Bot, Send, Sparkles, User, Mic, MicOff, Volume2, VolumeX } from 'lucide-react';

const Chatbot = ({ irrigationOn, setIrrigationOn, sensorData, isAutoMode, language }) => {
  const translations = {
    en: {
      online: "System Online. 🤖 I am your AI Farm Supervisor. How can I assist with your agricultural operations today?",
      moisture: "The current soil moisture is",
      dry: "The ground is critically dry.",
      hydrated: "The soil is properly hydrated.",
      auto_active: "Smart Auto is handling irrigation.",
      temp: "Current ambient temperature is",
      thermal_stress: "Thermal stress alert.",
      stable: "Thermal conditions are stable.",
      humidity: "Ambient humidity is",
      health: "Multispectral analysis indicates 98% vegetation health.",
      thanks: "Understood. Have a productive day, Farmer.",
      help: "I can monitor soil moisture, temperature, and irrigation status. Try asking: 'What is the soil moisture?'",
      irr_active: "Irrigation is already active.",
      irr_auto: "The Smart Auto system is managing the flow.",
      irr_stress: "Smart Auto is active—irrigation is triggering to mitigate crop stress (Low Moisture or Heat).",
      irr_optimal: "No, crop health metrics (Moisture & Temperature) are currently in the Optimal zone.",
      irr_manual: "Yes, moisture is low. Since Auto Mode is OFF, you should turn it on manually.",
      irr_suff: "No, moisture is currently sufficient."
    },
    ta: {
      online: "கணினி தயார். 🤖 நான் உங்கள் விவசாய மேற்பார்வையாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
      moisture: "தற்போதைய மண் ஈரப்பதம்",
      dry: "மண் மிகவும் காய்ந்து போய் உள்ளது.",
      hydrated: "மண் போதுமான ஈரப்பதத்துடன் உள்ளது.",
      auto_active: "தானியங்கி பாசனம் செயல்படுகிறது.",
      temp: "தற்போதைய வெப்பநிலை",
      thermal_stress: "வெப்ப அழுத்தம் எச்சரிக்கை.",
      stable: "வெப்பநிலை சீராக உள்ளது.",
      humidity: "காற்று ஈரப்பதம்",
      health: "பயிர் ஆரோக்கியம் 98% சிறப்பாக உள்ளது.",
      thanks: "மிக்க நன்றி. உங்கள் நாள் சிறப்பாக அமையட்டும்.",
      help: "மண் ஈரப்பதம், வெப்பநிலை மற்றும் பாசன நிலையை என்னால் கண்காணிக்க முடியும். 'மண் ஈரப்பதம் என்ன?' என்று கேட்டுப் பாருங்கள்.",
      irr_active: "பாசனம் ஏற்கனவே செயல்பாட்டில் உள்ளது.",
      irr_auto: "தானியங்கி பாசன முறை இதை நிர்வகிக்கிறது.",
      irr_stress: "தானியங்கி பாசனம் தயார்—குறைந்த ஈரப்பதம் அல்லது வெப்பத்தை குறைக்க பாசனம் தொடங்குகிறது.",
      irr_optimal: "இல்லை, ஈரப்பதம் மற்றும் வெப்பநிலை தற்போது சீராக உள்ளது.",
      irr_manual: "ஆம், ஈரப்பதம் குறைவாக உள்ளது. தானியங்கி முறை அணைக்கப்பட்டுள்ளதால், தாங்கள் கைமுறையாக இயக்கவும்.",
      irr_suff: "இல்லை, தற்போது ஈரப்பதம் போதுமானதாக உள்ளது."
    }
  };

  const t = translations[language || 'en'];

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('smartFarmChatbotSettings');
    const settings = saved ? JSON.parse(saved) : null;
    return [
      { id: 1, text: settings?.greeting || t.online, isBot: true }
    ];
  });
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [micSupported, setMicSupported] = useState(false);
  const [adminSettings, setAdminSettings] = useState(() => {
    const saved = localStorage.getItem('smartFarmChatbotSettings');
    return saved ? JSON.parse(saved) : {
      greeting: 'Hello! I am your Smart Farm AI Assistant. How can I help you today?',
      keywords: 'moisture, temperature, irrigation, crop, soil, water, rainfall, humidity, fertilizer',
      enabled: true
    };
  });
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const synthRef = useRef(window.speechSynthesis);

  // Check browser support & setup SpeechRecognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      setMicSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = language === 'ta' ? 'ta-IN' : 'en-IN';

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
        // Auto-send after voice input
        setTimeout(() => {
          sendMessage(transcript);
        }, 300);
      };

      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
    }
  }, [language]);

  // Update recognition language when language prop changes
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = language === 'ta' ? 'ta-IN' : 'en-IN';
    }
  }, [language]);

  const speak = useCallback((text) => {
    if (!voiceEnabled || !synthRef.current) return;
    synthRef.current.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = language === 'ta' ? 'ta-IN' : 'en-IN';
    utter.rate = 0.95;
    utter.pitch = 1.05;

    // Try to pick a local voice matching the language
    const voices = synthRef.current.getVoices();
    const langCode = language === 'ta' ? 'ta' : 'en';
    const preferred = voices.find(v => v.lang.startsWith(langCode));
    if (preferred) utter.voice = preferred;

    utter.onstart = () => setIsSpeaking(true);
    utter.onend = () => setIsSpeaking(false);
    utter.onerror = () => setIsSpeaking(false);
    synthRef.current.speak(utter);
  }, [voiceEnabled, language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Stop speech when voice is disabled
  useEffect(() => {
    if (!voiceEnabled) synthRef.current?.cancel();
  }, [voiceEnabled]);

  const getBotResponse = (userText) => {
    const lowerInput = userText.toLowerCase();

    const responses = {
      en: {
        greeting: "Hello, I am your Farm AI. How can I assist you today?",
        health: "Your farm is in good condition. Soil moisture is optimal, temperature is stable, and irrigation system is ready.",
        moisture: `The current soil moisture is ${sensorData?.moisture || 67}%. ${sensorData?.moisture < 35 ? "The ground is critically dry." : "The soil is properly hydrated."}`,
        irrigation_ask: irrigationOn ? "Irrigation is already running." : "Yes, you can start irrigation if moisture is below 40%. Want me to turn it on?",
        temp: `Current temperature is ${sensorData?.temperature || 24}°C.`,
        humidity: `Ambient humidity is ${sensorData?.humidity || 54}%. It's suitable for crops.`,
        report: "Today's Farm Report: Soil Health (98%), Avg Temp (25°C), Solar Output (12.4 kW). All systems nominal.",
        irrigation_status: irrigationOn ? "Yes, the irrigation system is currently ON." : "No, the irrigation system is currently OFF.",
        water_usage: "Today's water usage is approximately 450 Liters. Within optimal limits.",
        need_water: sensorData?.moisture < 35 ? "Yes, crops need water. Soil moisture is low." : "No, crops have sufficient water right now.",
        alert: (sensorData?.temperature > 40 || sensorData?.moisture < 20) ? "ALERT: Critical environment conditions detected!" : "No active alerts. System is secure.",
        soil_health: "Soil health is at 98% (PRIME). Nutrient levels are well balanced.",
        sensor_data: `Live Data: Moisture ${sensorData?.moisture || 67}%, Temp ${sensorData?.temperature || 24}°C, Humidity ${sensorData?.humidity || 54}%.`,
        last_irrigation: "Irrigation was last active today at 06:30 AM for 45 minutes.",
        high_temp: sensorData?.temperature > 35 ? "Yes, temperature is unusually high today." : "No, temperature is within the safe range.",
        fertilizer: "Based on current soil data, no additional fertilizer is needed this week.",
        water_tank: "Water tank reserve is at 67%. Sufficient for the next 4 days.",
        rainfall: "Weather forecast indicates a 20% chance of light rain later this evening.",
        crop_health: "Multispectral analysis indicates 98% vegetation health. Crops are thriving.",
        analytics: "Analytics: 12% increase in growth rate this month. Resource efficiency up by 8%.",
        crops_growing: "Currently cultivating Paddy (Rice) in main fields. Growth stage: Vegetative.",
        pump_status: "The main irrigation pump is online and functioning with stable pressure.",
        turn_on_irrigation: "Understood. Activating irrigation system now.",
        turn_off_irrigation: "Understood. Deactivating irrigation system.",
        temp_graph: "Temperature has been hovering between 22°C and 28°C today. Please check the Live Graph panel.",
        electricity: "Total electricity used today is 18 kWh. Solar grid produced 24 kWh.",
        suggestions: "Suggestion: Maintain current irrigation schedule. Consider adding organic compost next month.",
        morning: "Good morning! Your farm systems are running normally. How can I help you today?",
        afternoon: "Good afternoon! Farm sensors are active. Let me know if you want today's farm data.",
        evening: "Good evening! Irrigation and farm monitoring are active.",
        night: "Good night! Your farm systems will continue monitoring overnight.",
        thanks: "You're welcome! I'm always here to help with your farm.",
        hi: "Hello! How is your farming day going?",
        hello_ai: "Hello! I am your Smart Farm Assistant. Ask me about your farm anytime.",
        default: "I am your Farm AI. I can check soil moisture, temperature, or farm health. Ask me something like 'How is my farm health?'"
      },
      ta: {
        greeting: "வணக்கம், நான் உங்கள் பண்ணை AI. இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
        health: "உங்கள் பண்ணை நல்ல நிலையில் உள்ளது. மண் ஈரப்பதம் சரியாக உள்ளது, வெப்பநிலை நிலையாக உள்ளது, நீர்ப்பாசன அமைப்பு தயார் நிலையில் உள்ளது.",
        moisture: `தற்போதைய மண் ஈரப்பதம் ${sensorData?.moisture || 67}%. ${sensorData?.moisture < 35 ? "மண் மிகவும் காய்ந்து போய் உள்ளது." : "மண் போதுமான ஈரப்பதத்துடன் உள்ளது."}`,
        irrigation_ask: irrigationOn ? "நீர்ப்பாசனம் ஏற்கனவே செயல்பாட்டில் உள்ளது." : "ஆம், ஈரப்பதம் 40% க்கும் குறைவாக இருந்தால் தொடங்கலாம். நான் நீர்ப்பாசனத்தை இயக்கட்டுமா?",
        temp: `தற்போதைய வெப்பநிலை ${sensorData?.temperature || 24}°C.`,
        humidity: `காற்று ஈரப்பதம் ${sensorData?.humidity || 54}%. இது பயிர்களுக்கு ஏற்றது.`,
        report: "இன்றைய பண்ணை அறிக்கை: மண் ஆரோக்கியம் (98%), சராசரி வெப்பநிலை (25°C), சூரிய சக்தி (12.4 kW). அனைத்தும் சீராக உள்ளது.",
        irrigation_status: irrigationOn ? "ஆம், நீர்ப்பாசன அமைப்பு இயங்குகிறது." : "இல்லை, நீர்ப்பாசன அமைப்பு தற்போது நிறுத்தப்பட்டுள்ளது.",
        water_usage: "இன்று தோராயமாக 450 லிட்டர் தண்ணீர் பயன்படுத்தப்பட்டுள்ளது. இது சரியான அளவு.",
        need_water: sensorData?.moisture < 35 ? "ஆம், பயிர்களுக்கு தண்ணீர் தேவை. மண் ஈரப்பதம் குறைவாக உள்ளது." : "இல்லை, பயிர்களுக்கு போதுமான தண்ணீர் உள்ளது.",
        alert: (sensorData?.temperature > 40 || sensorData?.moisture < 20) ? "எச்சரிக்கை: பண்ணையில் அதிக வெப்பநிலை அல்லது குறைந்த ஈரப்பதம் உள்ளது!" : "பண்ணையில் தற்போது எந்த எச்சரிக்கையும் இல்லை. எல்லாம் பாதுகாப்பாக உள்ளது.",
        soil_health: "மண் ஆரோக்கியம் 98% (சிறப்பு) ஆக உள்ளது. சத்துக்கள் சீராக உள்ளன.",
        sensor_data: `நேரடி தரவு: ஈரப்பதம் ${sensorData?.moisture || 67}%, வெப்பநிலை ${sensorData?.temperature || 24}°C, காற்றில் ஈரப்பதம் ${sensorData?.humidity || 54}%.`,
        last_irrigation: "கடைசியாக நீர்ப்பாசனம் இன்று காலை 06:30 மணிக்கு 45 நிமிடங்கள் இயங்கியது.",
        high_temp: sensorData?.temperature > 35 ? "ஆம், இன்று வெப்பநிலை அதிகமாக உள்ளது." : "இல்லை, வெப்பநிலை பாதுகாப்பான அளவிலேயே உள்ளது.",
        fertilizer: "தற்போதைய மண் தரவுகளின்படி, இந்த வாரம் கூடுதல் உரம் தேவையில்லை.",
        water_tank: "தண்ணீர் தொட்டி இருப்பு 67% உள்ளது. அடுத்த 4 நாட்களுக்கு போதுமானது.",
        rainfall: "இன்று மாலை லேசான மழை பெய்வதற்கு 20% வாய்ப்பு உள்ளது.",
        crop_health: "உங்கள் பயிர்கள் 98% ஆரோக்கியமாக, செழிப்பாக வளர்கின்றன.",
        analytics: "பகுப்பாய்வு: இந்த மாதம் பயிர் வளர்ச்சி 12% அதிகரித்துள்ளது. வள செயல்பாடு 8% மேம்பட்டுள்ளது.",
        crops_growing: "தற்போது பிரதான வயல்களில் நெல் பயிரிடப்பட்டுள்ளது. வளர்ச்சி நிலை: தழைப்பருவம்.",
        pump_status: "நீர்ப்பாசன பம்ப் சீரான அழுத்தத்துடன் சரியாக இயங்குகிறது.",
        turn_on_irrigation: "சரி. நீர்ப்பாசன அமைப்பை இயக்குகிறேன்.",
        turn_off_irrigation: "சரி. நீர்ப்பாசன அமைப்பை நிறுத்துகிறேன்.",
        temp_graph: "இன்று வெப்பநிலை 22°C க்கும் 28°C க்கும் இடையில் உள்ளது. நேரடி வரைபடத்தைப் பார்க்கவும்.",
        electricity: "இன்று பயன்படுத்தப்பட்ட மின்சாரம் 18 kWh. சூரிய மின்சாரம் 24 kWh உற்பத்தியானது.",
        suggestions: "ஆலோசனை: தற்போதைய நீர்ப்பாசன நேரத்தை தொடரவும். அடுத்த மாதம் இயற்கை உரம் சேர்ப்பதை பரிசீலிக்கவும்.",
        morning: "காலை வணக்கம்! உங்கள் பண்ணை அமைப்புகள் சாதாரணமாக செயல்படுகின்றன. இன்று நான் எப்படி உதவலாம்?",
        afternoon: "மதியம் வணக்கம்! பண்ணை சென்சார்கள் செயல்பாட்டில் உள்ளன. இன்றைய பண்ணை தரவை பார்க்க வேண்டுமா?",
        evening: "மாலை வணக்கம்! நீர்ப்பாசனம் மற்றும் பண்ணை கண்காணிப்பு செயல்பாட்டில் உள்ளது.",
        night: "இனிய இரவு! உங்கள் பண்ணை அமைப்புகள் இரவு முழுவதும் கண்காணிப்பை தொடரும்.",
        thanks: "வரவேற்கிறேன்! உங்கள் பண்ணைக்கு உதவ நான் எப்போதும் தயார்.",
        hi: "வணக்கம்! உங்கள் விவசாய நாள் எப்படி செல்கிறது?",
        hello_ai: "வணக்கம்! நான் உங்கள் Smart Farm உதவியாளர். உங்கள் பண்ணையை பற்றி எப்போது வேண்டுமானாலும் கேளுங்கள்.",
        default: "நான் உங்கள் பண்ணை AI. மண் ஈரப்பதம், வெப்பநிலை பற்றி என்னிடம் கேட்கலாம். 'என் பண்ணையின் நிலை எப்படி உள்ளது?' என்று கேட்டுப் பாருங்கள்."
      }
    };

    const lang = language === 'ta' ? 'ta' : 'en';
    const r = responses[lang];

    if (lowerInput.includes('hello') || lowerInput.includes('hi ') || lowerInput.match(/^hi$/) || lowerInput.includes('வணக்கம்') || lowerInput.includes('good morning') || lowerInput.includes('good evening') || lowerInput.includes('ஹாய்')) {
      if (lowerInput.includes('farm health') || lowerInput.includes('பண்ணையின் நிலை') || lowerInput.includes('பண்ணையில் எல்லாம் சீராக') || lowerInput.includes('problems in the farm')) {
        return r.health;
      } else {
        return r.greeting;
      }
    }
    else if (lowerInput.includes('farm health') || lowerInput.includes('பண்ணையின் நிலை')) return r.health;
    else if (lowerInput.includes('soil moisture') || lowerInput.includes('மண் ஈரப்பதம்')) return r.moisture;
    else if (lowerInput.includes('start irrigation') || lowerInput.includes('irrigation on') || lowerInput.includes('நீர்ப்பாசனம் தொடங்க')) return r.irrigation_ask;
    else if (lowerInput.includes('temperature in the farm') || lowerInput.includes('வெப்பநிலை என்ன')) return r.temp;
    else if (lowerInput.includes('humidity level') || lowerInput.includes('ஈரப்பதம் சரியா')) return r.humidity;
    else if (lowerInput.includes('farm report') || lowerInput.includes('பண்ணை அறிக்கை')) return r.report;
    else if (lowerInput.includes('irrigation system running') || lowerInput.includes('நீர்ப்பாசன அமைப்பு இயங்கு')) return r.irrigation_status;
    else if (lowerInput.includes('water was used') || lowerInput.includes('தண்ணீர் பயன்படுத்த')) return r.water_usage;
    else if (lowerInput.includes('need more water') || lowerInput.includes('தண்ணீர் தேவைப்படு')) return r.need_water;
    else if (lowerInput.includes('any alert') || lowerInput.includes('ஏதேனும் எச்சரிக்கை')) return r.alert;
    else if (lowerInput.includes('soil health status') || lowerInput.includes('மண் ஆரோக்கிய நிலை')) return r.soil_health;
    else if (lowerInput.includes('farm sensor data') || lowerInput.includes('சென்சார் தரவு')) return r.sensor_data;
    else if (lowerInput.includes('irrigation last started') || lowerInput.includes('கடைசியாக நீர்ப்பாசனம்')) return r.last_irrigation;
    else if (lowerInput.includes('temperature too high') || lowerInput.includes('வெப்பநிலை அதிகமா')) return r.high_temp;
    else if (lowerInput.includes('add fertilizer') || lowerInput.includes('உரம் சேர்க்க')) return r.fertilizer;
    else if (lowerInput.includes('water tank level') || lowerInput.includes('தண்ணீர் தொட்டி அளவை')) return r.water_tank;
    else if (lowerInput.includes('rainfall expected') || lowerInput.includes('மழை எதிர்பார்க்க')) return r.rainfall;
    else if (lowerInput.includes('healthy are my crops') || lowerInput.includes('எவ்வளவு ஆரோக்கியமா')) return r.crop_health;
    else if (lowerInput.includes('farm analytics') || lowerInput.includes('பகுப்பாய்வு தரவு')) return r.analytics;
    else if (lowerInput.includes('crops are growing') || lowerInput.includes('எந்த பயிர்கள் வளர்')) return r.crops_growing;
    else if (lowerInput.includes('pump working') || lowerInput.includes('நீர்ப்பாசன பம்ப் சரியா')) return r.pump_status;
    else if (lowerInput.includes('turn on irrigation') || lowerInput.includes('நீர்ப்பாசன அமைப்பை இயக்க')) {
      if (!irrigationOn) setIrrigationOn(true);
      return r.turn_on_irrigation;
    }
    else if (lowerInput.includes('turn off irrigation') || lowerInput.includes('நீர்ப்பாசன அமைப்பை நிறுத்த')) {
      if (irrigationOn) setIrrigationOn(false);
      return r.turn_off_irrigation;
    }
    else if (lowerInput.includes('temperature graph') || lowerInput.includes('வெப்பநிலை வரைபடத்')) return r.temp_graph;
    else if (lowerInput.includes('electricity is used') || lowerInput.includes('மின்சாரம் பயன்படுத்த')) return r.electricity;
    else if (lowerInput.includes('suggestions for better crop') || lowerInput.includes('பயிர்கள் நல்ல வளர்ச்சிக்கு')) return r.suggestions;
    
    // Check Admin defined keywords
    const adminKeywords = adminSettings.keywords.split(',').map(k => k.trim().toLowerCase());
    if (adminKeywords.some(kw => lowerInput.includes(kw))) {
       // If it's a keyword but no specific response yet, give a general helpful response in context
       return r.health; 
    }

    return r.default;
  };

  const sendMessage = useCallback((textOverride) => {
    const text = typeof textOverride === 'string' ? textOverride : input;
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), text, isBot: false };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = getBotResponse(text);
      setIsTyping(false);
      setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, isBot: true }]);
      speak(botResponse);
    }, 1200);
  }, [input, language, irrigationOn, sensorData, voiceEnabled]);

  const handleSend = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const toggleListening = () => {
    if (!micSupported || !recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      synthRef.current?.cancel();
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const toggleVoice = () => {
    setVoiceEnabled(prev => {
      if (prev) synthRef.current?.cancel();
      return !prev;
    });
  };

  // Mic pulse animation style
  const micPulse = isListening ? {
    animation: 'micPulse 1s ease-in-out infinite',
    background: 'rgba(239,68,68,0.2)',
    border: '1px solid rgba(239,68,68,0.6)',
  } : {};

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '0', border: '1px solid var(--border)' }}>
      {/* Header */}
      <div style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ padding: '8px', background: 'var(--primary-glow)', borderRadius: '10px' }}>
            <Bot color="var(--primary)" size={20} />
          </div>
          <div>
             <h3 style={{ fontSize: '1rem', fontWeight: '800', color: '#fff' }}>{language === 'ta' ? 'பண்ணை AI' : 'Farm AI'}</h3>
             <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
               <span className="green-dot" style={{ width: '6px', height: '6px' }}></span>
               <span style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: '600' }}>{language === 'ta' ? 'ஆன்லைன்' : 'ONLINE'}</span>
             </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Voice output toggle */}
          <button
            onClick={toggleVoice}
            title={voiceEnabled ? (language === 'ta' ? 'குரல் அணைக்க' : 'Mute Voice') : (language === 'ta' ? 'குரல் இயக்க' : 'Enable Voice')}
            style={{
              background: voiceEnabled ? 'rgba(74,222,128,0.1)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${voiceEnabled ? 'rgba(74,222,128,0.4)' : 'var(--border)'}`,
              borderRadius: '10px',
              padding: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s',
            }}
          >
            {voiceEnabled
              ? <Volume2 size={15} color={isSpeaking ? '#4ade80' : 'var(--primary)'} style={isSpeaking ? { filter: 'drop-shadow(0 0 4px #4ade80)' } : {}} />
              : <VolumeX size={15} color="var(--text-dim)" />
            }
          </button>
          <Sparkles size={18} color="var(--primary)" opacity={0.5} />
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: 'flex',
              gap: '12px',
              flexDirection: msg.isBot ? 'row' : 'row-reverse',
              alignSelf: msg.isBot ? 'flex-start' : 'flex-end',
              maxWidth: '90%'
            }}
          >
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: msg.isBot ? 'var(--primary-glow)' : 'rgba(255,255,255,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              marginTop: '4px'
            }}>
              {msg.isBot ? <Bot size={16} color="var(--primary)" /> : <User size={16} color="var(--text-dim)" />}
            </div>
            <div style={{
              background: msg.isBot ? 'rgba(255, 255, 255, 0.03)' : 'var(--primary)',
              border: msg.isBot ? '1px solid var(--border)' : '1px solid var(--primary)',
              color: msg.isBot ? 'var(--text-main)' : '#050807',
              padding: '12px 16px',
              borderRadius: msg.isBot ? '0 16px 16px 16px' : '16px 0 16px 16px',
              fontSize: '0.85rem',
              lineHeight: '1.5',
              fontWeight: msg.isBot ? '400' : '600',
              boxShadow: msg.isBot ? 'none' : '0 4px 15px var(--primary-glow)'
            }}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div style={{ display: 'flex', gap: '12px', alignSelf: 'flex-start' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={16} color="var(--primary)" />
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '12px 16px', borderRadius: '0 16px 16px 16px', display: 'flex', gap: '4px' }}>
              <div className="green-dot" style={{ width: '4px', height: '4px', animationDelay: '0s' }}></div>
              <div className="green-dot" style={{ width: '4px', height: '4px', animationDelay: '0.2s' }}></div>
              <div className="green-dot" style={{ width: '4px', height: '4px', animationDelay: '0.4s' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Voice status bar */}
      {isListening && (
        <div style={{
          margin: '0 24px 8px',
          padding: '8px 14px',
          background: 'rgba(239,68,68,0.08)',
          border: '1px solid rgba(239,68,68,0.35)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.78rem',
          color: '#f87171',
          fontWeight: '600',
        }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444', display: 'inline-block', animation: 'micPulse 1s ease-in-out infinite' }}></span>
          {language === 'ta' ? '🎙️ கேட்கிறேன்...' : '🎙️ Listening...'}
        </div>
      )}

      {/* Input bar */}
      <div style={{ padding: '12px 24px 24px', borderTop: '1px solid var(--border)' }}>
        <form onSubmit={handleSend} style={{ display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '16px', padding: '6px', border: '1px solid var(--border)', transition: 'all 0.3s' }}
          onFocusCapture={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
          onBlurCapture={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={language === 'ta' ? 'AI மேற்பார்வையாளரிடம் கேளுங்கள்...' : 'Ask AI Supervisor...'}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              color: 'var(--text-main)',
              outline: 'none',
              fontSize: '0.85rem',
              paddingLeft: '12px'
            }}
          />

          {/* Mic button */}
          {micSupported && (
            <button
              type="button"
              onClick={toggleListening}
              title={isListening
                ? (language === 'ta' ? 'கேட்பதை நிறுத்து' : 'Stop Listening')
                : (language === 'ta' ? 'குரலில் கேளுங்கள்' : 'Speak to AI')}
              style={{
                background: isListening ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${isListening ? 'rgba(239,68,68,0.5)' : 'var(--border)'}`,
                color: isListening ? '#f87171' : 'var(--text-dim)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '12px',
                transition: 'all 0.3s',
                flexShrink: 0,
                ...micPulse,
              }}
            >
              {isListening ? <MicOff size={16} /> : <Mic size={16} />}
            </button>
          )}

          {/* Send button */}
          <button
            type="submit"
            style={{
              background: 'var(--primary)',
              border: 'none',
              color: '#050807',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              borderRadius: '12px',
              transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              flexShrink: 0,
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Send size={18} />
          </button>
        </form>

        {/* Voice hint */}
        <div style={{ textAlign: 'center', marginTop: '8px', fontSize: '0.68rem', color: 'var(--text-dim)', opacity: 0.6 }}>
          {language === 'ta'
            ? '🎙️ குரல் உள்ளீடு | 🔊 குரல் வெளியீடு ஆதரிக்கப்படுகிறது'
            : '🎙️ Voice Input | 🔊 Voice Output Supported'}
        </div>
      </div>

      {/* Inline keyframe for mic pulse */}
      <style>{`
        @keyframes micPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.15); }
        }
      `}</style>
    </div>
  );
};

export default Chatbot;
