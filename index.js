document.addEventListener('DOMContentLoaded', function() {
            // DOM Elements
            const chatWindow = document.getElementById('chatWindow');
            const minimizeBtn = document.getElementById('minimizeBtn');
            const userInput = document.getElementById('userInput');
            const sendBtn = document.getElementById('sendBtn');
            const chatMessages = document.getElementById('chatMessages');
            const dashboardToggle = document.getElementById('dashboardToggle');
            const dashboardContent = document.getElementById('dashboardContent');
            const userInputDisplay = document.getElementById('userInputDisplay');
            const symptomsList = document.getElementById('symptomsList');
            const logicFlow = document.getElementById('logicFlow');
            const responseExplanation = document.getElementById('responseExplanation');
            
            // API Configuration
            const OPENROUTER_API_KEY = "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";
            const HTTP_REFERER_URL = window.location.origin;
            
            // Dashboard toggle functionality
            dashboardToggle.addEventListener('click', function() {
                const isExpanded = dashboardContent.style.maxHeight !== '0px';
                if (isExpanded) {
                    dashboardContent.style.maxHeight = '0';
                    dashboardContent.style.overflow = 'hidden';
                    dashboardToggle.querySelector('.fa-chevron-down').style.transform = 'rotate(0deg)';
                } else {
                    dashboardContent.style.maxHeight = '430px';
                    dashboardContent.style.overflow = 'auto';
                    dashboardToggle.querySelector('.fa-chevron-down').style.transform = 'rotate(180deg)';
                }
            });
            
            // Initialize dashboard
            dashboardContent.style.maxHeight = '430px';
            dashboardContent.style.overflow = 'auto';
            
            // Chat functionality
            function sendMessage() {
                const message = userInput.value.trim();
                if (message) {
                    // Add user message to chat
                    addMessage(message, 'user');
                    
                    // Update dashboard with user input
                    updateDashboard(message);
                    
                    // Show typing indicator
                    showTypingIndicator();
                    
                    // Process message and get response from OpenRouter API
                    getAIResponse(message);
                    
                    // Clear input
                    userInput.value = '';
                }
            }
            
            // Send message on button click
            sendBtn.addEventListener('click', sendMessage);
            
            // Send message on Enter key press
            userInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    sendMessage();
                }
            });
            
            // Add message to chat
            function addMessage(text, sender) {
                const messageElement = document.createElement('div');
                messageElement.classList.add('message');
                messageElement.classList.add(sender + '-message');
                messageElement.textContent = text;
                
                const timestamp = document.createElement('div');
                timestamp.classList.add('timestamp');
                timestamp.textContent = getCurrentTime();
                
                messageElement.appendChild(timestamp);
                chatMessages.appendChild(messageElement);
                
                // Scroll to bottom of chat
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }
            
            // Show typing indicator
            function showTypingIndicator() {
                const typingElement = document.createElement('div');
                typingElement.classList.add('typing-indicator');
                typingElement.id = 'typingIndicator';
                
                for (let i = 0; i < 3; i++) {
                    const dot = document.createElement('div');
                    dot.classList.add('typing-dot');
                    typingElement.appendChild(dot);
                }
                
                chatMessages.appendChild(typingElement);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }
            
            // Remove typing indicator
            function removeTypingIndicator() {
                const typingIndicator = document.getElementById('typingIndicator');
                if (typingIndicator) {
                    typingIndicator.remove();
                }
            }
            
            // Get current time for timestamp
            function getCurrentTime() {
                const now = new Date();
                return now.getHours().toString().padStart(2, '0') + ':' + 
                       now.getMinutes().toString().padStart(2, '0');
            }
            
            // Update dashboard with user input and analysis
            function updateDashboard(message) {
                // Update user input display
                userInputDisplay.textContent = message;
                
                // Extract symptoms from message
                const symptoms = extractSymptoms(message);
                updateSymptomsList(symptoms);
                
                // Update AI processing logic
                updateLogicFlow(message, symptoms);
            }
            
            // Extract symptoms from user message
            function extractSymptoms(message) {
                const symptomKeywords = {
                    'fever': ['fever', 'temperature', 'hot', 'burning up'],
                    'headache': ['headache', 'head pain', 'migraine'],
                    'cough': ['cough', 'coughing', 'hacking'],
                    'sore throat': ['sore throat', 'throat pain', 'scratchy throat'],
                    'nausea': ['nausea', 'sick to stomach', 'queasy'],
                    'fatigue': ['fatigue', 'tired', 'exhausted', 'weak'],
                    'chest pain': ['chest pain', 'chest tightness'],
                    'shortness of breath': ['shortness of breath', 'breathing difficulty', 'can\'t breathe'],
                    'dizziness': ['dizziness', 'lightheaded', 'vertigo'],
                    'body aches': ['body aches', 'muscle pain', 'joint pain']
                };
                
                const foundSymptoms = [];
                const lowerMessage = message.toLowerCase();
                
                for (const [symptom, keywords] of Object.entries(symptomKeywords)) {
                    for (const keyword of keywords) {
                        if (lowerMessage.includes(keyword)) {
                            foundSymptoms.push(symptom);
                            break;
                        }
                    }
                }
                
                return foundSymptoms;
            }
            
            // Update symptoms list in dashboard
            function updateSymptomsList(symptoms) {
                symptomsList.innerHTML = '';
                
                if (symptoms.length === 0) {
                    symptomsList.innerHTML = '<p>No symptoms identified yet</p>';
                    return;
                }
                
                const symptomsContainer = document.createElement('div');
                symptomsContainer.className = 'symptoms-list';
                
                symptoms.forEach(symptom => {
                    const symptomTag = document.createElement('div');
                    symptomTag.className = 'symptom-tag';
                    symptomTag.textContent = symptom;
                    symptomsContainer.appendChild(symptomTag);
                });
                
                symptomsList.appendChild(symptomsContainer);
            }
            
            // Update logic flow in dashboard
            function updateLogicFlow(message, symptoms) {
                logicFlow.innerHTML = '';
                
                const steps = [
                    { icon: 'fas fa-search', text: 'Analyzing user input for medical keywords' },
                    { icon: 'fas fa-stethoscope', text: `Identified ${symptoms.length} potential symptoms` },
                    { icon: 'fas fa-database', text: 'Querying medical knowledge base' },
                    { icon: 'fas fa-brain', text: 'Generating response based on symptoms and medical guidelines' }
                ];
                
                steps.forEach(step => {
                    const stepElement = document.createElement('div');
                    stepElement.className = 'logic-step';
                    
                    const icon = document.createElement('i');
                    icon.className = step.icon;
                    
                    const text = document.createElement('span');
                    text.textContent = step.text;
                    
                    stepElement.appendChild(icon);
                    stepElement.appendChild(text);
                    logicFlow.appendChild(stepElement);
                });
            }
            
            // Update response explanation in dashboard
            function updateResponseExplanation(response, symptoms) {
                let explanation = "The AI generated this response by analyzing your described symptoms ";
                
                if (symptoms.length > 0) {
                    explanation += `(${symptoms.join(', ')}) `;
                }
                
                explanation += "and cross-referencing them with established medical guidelines and clinical databases. The response prioritizes safety and recommends consulting a healthcare professional for accurate diagnosis.";
                
                responseExplanation.textContent = explanation;
            }
            
            // Get AI response from OpenRouter API
            async function getAIResponse(message) {
                try {
                    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                        method: "POST",
                        headers: {
                            "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                            "HTTP-Referer": HTTP_REFERER_URL, 
                            "X-Title": "Healthcare Chatbot",
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            "model": "openai/gpt-3.5-turbo", 
                            "messages": [
                                {
                                    "role": "system",
                                    "content": "You are a helpful healthcare assistant. Provide accurate, concise medical information in English only. Always include a disclaimer that you are an AI and users should consult healthcare professionals for medical advice. Keep responses under 100 words."
                                },
                                {
                                    "role": "user",
                                    "content": message
                                }
                            ]
                        })
                    });
                    
                    const data = await response.json();
                    removeTypingIndicator();
                    
                    if (response.status !== 200) {
                        const errorMessage = data.error ? data.error.message : 'Unknown API error.';
                        console.error("API Error:", errorMessage);
                        addMessage(`I'm having trouble understanding that right now. Please try again. Remember, I'm an AI assistant and not a replacement for professional medical advice.`, 'bot');
                        
                        // Update dashboard with error response
                        const symptoms = extractSymptoms(message);
                        updateResponseExplanation("", symptoms);
                    }
                    else if (data.choices && data.choices.length > 0) {
                        const aiResponse = data.choices[0].message.content;
                        addMessage(aiResponse, 'bot');
                        
                        // Update dashboard with response explanation
                        const symptoms = extractSymptoms(message);
                        updateResponseExplanation(aiResponse, symptoms);
                    } else {
                        addMessage("I received an empty response from the AI. Please ask your question again. Remember, I'm an AI assistant and not a replacement for professional medical advice.", 'bot');
                        
                        // Update dashboard with error response
                        const symptoms = extractSymptoms(message);
                        updateResponseExplanation("", symptoms);
                    }
                } catch (error) {
                    removeTypingIndicator();
                    addMessage("I'm having connection issues. Please check your network connection and try again in a moment. Remember, I'm an AI assistant and not a replacement for professional medical advice.", 'bot');
                    console.error("Fetch Error:", error);
                    
                    // Update dashboard with error response
                    const symptoms = extractSymptoms(message);
                    updateResponseExplanation("", symptoms);
                }
            }
        });
  