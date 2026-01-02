import React, { useState } from 'react';
import { FaRobot, FaTimes, FaPaperPlane } from 'react-icons/fa';

const AIChatBox = ({ problemContext }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I\'m your AI assistant. I can help you with:\n• Problem-solving strategies\n• Technology tips\n• Design advice\n• General guidance\n\nWhat would you like to know?' }
  ]);
  const [input, setInput] = useState('');

  // Enhanced rule-based responses
  const getAIResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();
    
    // Greeting responses
    if (lowerInput.match(/\b(hi|hello|hey|greetings)\b/)) {
      return 'Hello! 👋 How can I help you today? Feel free to ask about problem-solving, technology, design, or any challenges you\'re facing!';
    }
    
    // How to solve/fix questions
    if (lowerInput.includes('how to solve') || lowerInput.includes('how to fix') || lowerInput.includes('how do i fix')) {
      return '🔧 Here\'s a step-by-step approach:\n\n1. **Define the problem clearly** - What exactly isn\'t working?\n2. **Research similar issues** - Check if others faced this\n3. **Break it down** - Divide into smaller tasks\n4. **Test solutions** - Try different approaches\n5. **Document your fix** - Help others learn from it\n\nWhat specific problem are you working on?';
    }
    
    // Starting/beginning questions
    if (lowerInput.match(/\b(start|begin|getting started|where to start)\b/)) {
      return '🚀 Great question! Here\'s how to start:\n\n• **Step 1:** Clearly understand what needs to be done\n• **Step 2:** Research best practices and examples\n• **Step 3:** Plan your approach before diving in\n• **Step 4:** Start with the simplest version first\n• **Step 5:** Iterate and improve gradually\n\nWhat project or problem are you starting with?';
    }
    
    // Help/stuck questions
    if (lowerInput.match(/\b(help|stuck|blocked|struggling)\b/)) {
      return '💡 Don\'t worry, we all get stuck! Try these:\n\n• **Take a break** - Fresh eyes help\n• **Explain it aloud** - Rubber duck debugging works!\n• **Ask specific questions** - In problem comments\n• **Check documentation** - Often has answers\n• **Look at similar problems** - Learn from others\n• **Break it into smaller pieces** - Tackle one at a time\n\nWhat specific part is challenging you?';
    }
    
    // Technology/code related
    if (lowerInput.match(/\b(code|coding|programming|technology|tech|app|website|software|bug|error)\b/)) {
      return '💻 For technology problems:\n\n• **Read error messages carefully** - They tell you what\'s wrong\n• **Check documentation** - Official docs are goldmines\n• **Search the error** - Google + Stack Overflow\n• **Test in isolation** - Simplify to find the issue\n• **Use console.log** - Debug step by step\n• **Ask on forums** - Dev community is helpful\n\nWhat technology are you working with?';
    }
    
    // Design related
    if (lowerInput.match(/\b(design|ui|ux|interface|visual|layout|style|color|font)\b/)) {
      return '🎨 For design challenges:\n\n• **Study inspiration** - Dribbble, Behance, Awwwards\n• **Think user-first** - What does user need?\n• **Keep it simple** - Less is more\n• **Use consistent spacing** - Grid systems help\n• **Limit colors** - 2-3 main colors max\n• **Get feedback early** - Show others your work\n\nWhat are you designing?';
    }
    
    // Business/planning related
    if (lowerInput.match(/\b(business|plan|strategy|marketing|customer|user|growth)\b/)) {
      return '📊 For business problems:\n\n• **Understand your users** - Talk to them directly\n• **Start with MVP** - Minimum viable product first\n• **Validate assumptions** - Test before building\n• **Focus on one thing** - Do it really well\n• **Get feedback constantly** - Iterate based on data\n• **Network actively** - Connect with others\n\nWhat business challenge are you facing?';
    }
    
    // Learning related
    if (lowerInput.match(/\b(learn|learning|study|tutorial|course|teach|education)\b/)) {
      return '📚 Learning tips:\n\n• **Learn by doing** - Build projects, not just read\n• **Break it down** - One concept at a time\n• **Practice daily** - Consistency beats intensity\n• **Teach others** - Best way to master something\n• **Use multiple resources** - Different perspectives help\n• **Join communities** - Learn with others\n\nWhat are you trying to learn?';
    }
    
    // Time management
    if (lowerInput.match(/\b(time|deadline|schedule|organize|productivity|focus)\b/)) {
      return '⏰ Time management tips:\n\n• **Break into tasks** - Small, doable chunks\n• **Set priorities** - What\'s most important?\n• **Use time blocks** - Focus periods + breaks\n• **Eliminate distractions** - Close unnecessary tabs\n• **Track your time** - Know where it goes\n• **Set realistic goals** - Don\'t overcommit\n\nWhat deadline are you working toward?';
    }
    
    // Motivation/confidence
    if (lowerInput.match(/\b(can\'t|difficult|hard|impossible|frustrated|give up|quit)\b/)) {
      return '💪 Remember:\n\n• **Everyone struggles** - Even experts were beginners\n• **Break it down** - Small wins build momentum\n• **Progress over perfection** - Done is better than perfect\n• **Take breaks** - Rest is productive too\n• **Celebrate small wins** - Acknowledge progress\n• **You got this!** - Keep going, you\'re doing great!\n\nWhat specific challenge is frustrating you?';
    }
    
    // Thank you
    if (lowerInput.match(/\b(thank|thanks|appreciate|helpful)\b/)) {
      return 'You\'re very welcome! 😊 I\'m here to help anytime. Feel free to ask more questions or explore problems on Fixly. Good luck with your project! 🚀';
    }
    
    // Questions about Fixly
    if (lowerInput.match(/\b(fixly|this platform|this site|this app)\b/)) {
      return '🌟 About Fixly:\n\n• **Post problems** - Share challenges you face\n• **Solve problems** - Help others and build portfolio\n• **Get discovered** - Recruiters see your solutions\n• **Learn together** - Community-driven learning\n• **Build reputation** - Earn ratings and reviews\n\nHow can I help you use Fixly better?';
    }
    
    // Generic "what" questions
    if (lowerInput.startsWith('what ')) {
      return '🤔 That\'s an interesting question! Here\'s what I suggest:\n\n• **Be specific** - The more details, the better I can help\n• **Search online** - Google and Stack Overflow are great\n• **Check documentation** - If it\'s about a tool/technology\n• **Ask the community** - Post in problem comments\n\nCan you tell me more about what you\'re trying to do?';
    }
    
    // Generic "why" questions
    if (lowerInput.startsWith('why ')) {
      return '💭 Good question! Understanding the "why" is important:\n\n• **Context matters** - Every situation is different\n• **Trade-offs exist** - Pros and cons to consider\n• **Best practices evolve** - What works today changes\n• **Ask experts** - Post specific questions on Fixly\n\nWhat specifically are you wondering about?';
    }
    
    // Error-specific
    if (lowerInput.match(/\b(error|exception|crash|fail|broken|not working)\b/)) {
      return '🔍 Debugging checklist:\n\n• **Read the error message** - What exactly does it say?\n• **Check recent changes** - What did you change last?\n• **Google the error** - Others likely faced it\n• **Check syntax** - Missing semicolons, brackets?\n• **Verify data** - Is input what you expect?\n• **Use console/debugger** - Step through code\n\nWhat error are you getting?';
    }
    
    // Default response with context awareness
    const topics = [];
    if (lowerInput.length < 15) topics.push('Could you provide more details?');
    if (lowerInput.includes('?')) topics.push('That\'s a great question!');
    
    return `${topics.join(' ') || 'I understand!'} 🎯\n\nHere are some ways I can help:\n\n• **Problem-solving** - Strategies and approaches\n• **Technology** - Code, debugging, tools\n• **Design** - UI/UX, layouts, visuals\n• **Learning** - Resources and tips\n• **Productivity** - Time management, focus\n\nCould you tell me more about what you need help with? The more specific, the better!`;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages([...messages, userMessage]);
    setInput('');

    // Simulate thinking delay
    setTimeout(() => {
      const aiResponse = {
        role: 'assistant',
        text: getAIResponse(input)
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 600);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <button onClick={() => setIsOpen(true)} style={styles.floatingBtn} title="AI Assistant">
        <FaRobot size={24} />
      </button>
    );
  }

  return (
    <div style={styles.chatBox}>
      <div style={styles.header}>
        <div style={styles.headerTitle}>
          <FaRobot />
          <span>AI Assistant</span>
        </div>
        <button onClick={() => setIsOpen(false)} style={styles.closeBtn}>
          <FaTimes />
        </button>
      </div>

      <div style={styles.messages}>
        {messages.map((msg, idx) => (
          <div key={idx} style={msg.role === 'user' ? styles.userMessage : styles.aiMessage}>
            {msg.text}
          </div>
        ))}
      </div>

      <div style={styles.inputArea}>
        <input
          type="text"
          placeholder="Ask me anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          style={styles.input}
        />
        <button onClick={handleSend} style={styles.sendBtn} disabled={!input.trim()}>
          <FaPaperPlane />
        </button>
      </div>
    </div>
  );
};

const styles = {
  floatingBtn: {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-lg)',
    zIndex: 1000,
    border: 'none',
    cursor: 'pointer',
    transition: 'transform 0.2s'
  },
  chatBox: {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    width: '380px',
    height: '550px',
    backgroundColor: 'white',
    borderRadius: 'var(--radius-lg)',
    boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 1000,
    border: '1px solid var(--border)'
  },
  header: {
    padding: '1rem 1.25rem',
    backgroundColor: 'var(--primary)',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopLeftRadius: 'var(--radius-lg)',
    borderTopRightRadius: 'var(--radius-lg)'
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    fontWeight: 600,
    fontSize: '16px'
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '20px',
    cursor: 'pointer',
    padding: '0.25rem'
  },
  messages: {
    flex: 1,
    padding: '1.25rem',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    backgroundColor: '#f9fafb'
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: 'var(--primary)',
    color: 'white',
    padding: '0.75rem 1rem',
    borderRadius: '14px 14px 4px 14px',
    maxWidth: '75%',
    wordWrap: 'break-word',
    whiteSpace: 'pre-wrap',
    fontSize: '14px',
    lineHeight: '1.5',
    boxShadow: '0 2px 8px rgba(20, 184, 166, 0.2)'
  },
  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: 'white',
    color: 'var(--text)',
    padding: '0.75rem 1rem',
    borderRadius: '14px 14px 14px 4px',
    maxWidth: '75%',
    wordWrap: 'break-word',
    whiteSpace: 'pre-wrap',
    fontSize: '14px',
    lineHeight: '1.5',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    border: '1px solid var(--border)'
  },
  inputArea: {
    display: 'flex',
    padding: '1rem 1.25rem',
    borderTop: '1px solid var(--border)',
    gap: '0.75rem',
    backgroundColor: 'white',
    borderBottomLeftRadius: 'var(--radius-lg)',
    borderBottomRightRadius: 'var(--radius-lg)'
  },
  input: {
    flex: 1,
    padding: '0.75rem 1rem',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    fontSize: '14px',
    outline: 'none',
    fontFamily: 'inherit'
  },
  sendBtn: {
    backgroundColor: 'var(--primary)',
    color: 'white',
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius)',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s'
  }
};

export default AIChatBox;
