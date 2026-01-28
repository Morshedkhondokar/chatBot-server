import Bot from "../models/bot.model.js";
import User from "../models/user.model.js";

export const Message = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text?.trim()) {
      return res.status(400).json({ error: "Wrie something" });
    }

    const user = await User.create({
      sender: "user",
      text,
    });

    // bot trained data
    const botResponses = {
      hello: "Hello! How can I help you?",
      hi: "Hi there! I'm here to assist you",
      hey: "Hey! What can I do for you today?",
      "how are you": "I'm doing great, thanks for asking",
      "what's your name": "I'm RexBot, your friendly chatbot",
      "who made you": "I was created by a developer named Morshed",
      "what can you do": "I can chat with you and answer simple questions",
      "tell me a joke":
        "Why did the computer go to the doctor? Because it caught a virus",
      bye: "Goodbye! Have a nice day",
      "thank you": "You're welcome",
      thanks: "No problem! Happy to help",
      "what's up": "Just chatting with you. How about you?",
      "good morning": "Good morning! How's your day so far?",
      "good night": "Good night! Sleep tight",
      "who are you": "I'm RexBot, your AI assistant",
      "your creator": "I was built by Morshed",

      // Programming / React casual talk
      "do you know react":
        "Yes, I know React. It's a JavaScript library for building user interfaces",
      "what is react":
        "React is a library for building interactive UI components with a component-based approach",
      "what is javascript":
        "JavaScript is a programming language used for web development",
      html: "HTML is the standard markup language for creating web pages",
      css: "CSS is used to style HTML elements on a webpage",
      frontend:
        "Frontend is what users see and interact with in a web application",
      backend: "Backend is the server-side logic, databases, and APIs",
      fullstack: "Fullstack means working on both frontend and backend",

      // Random casual talk
      "how old are you": "I don't have an age, I'm just code",
      "what is your favorite color":
        "I don't have preferences, but black looks cool",
      "what is your favorite food": "I don't eat, but I like data",
      "are you human": "No, I'm a chatbot",
      "can you learn":
        "I can respond to new messages, but I don't learn like humans",

      // Fun / jokes / casual banter
      "knock knock": "Who's there?",
      "who is there": "Boo",
      "boo who": "Don't cry, it's just a joke",
      "programming joke":
        "Why do programmers prefer dark mode? Because light attracts bugs",
      "react joke":
        "Why did the React component break up? It didn't get the props it wanted",
      debug:
        "Debugging is like being a detective in a crime movie where you are also the murderer",
    };

    // default respon
    const defaultResponses = [
      "I was trained on limited data, so I might not know everything yet.",
      "I'm still learning! Can you ask something else?",
      "Sorry, I don't know that, but I'm happy to chat about other topics.",
      "I was trained on specific data, so some questions might be tricky for me.",
      "Hmm, I’m not sure about that. Maybe try asking differently?",
      "I can answer some things, but not everything. Let's try another question!",
      "I don’t have that information right now, but we can talk about other stuff.",
    ];

    const normarlizedText = text.toLowerCase().trim();

    const botResponse =
      botResponses[normarlizedText] || defaultResponses[Math.floor(Math.random() * defaultResponses.length)];

    const bot = await Bot.create({
      text: botResponse,
    });

    return res.status(200).json({
      userMessage: user.text,
      botMessage: bot.text,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error" });
  }
};
