export default function Home() {
  return (
    <div className="container">
      <header className="header">
        <h1>What Claude Can Do</h1>
        <p>Your AI-powered assistant for coding, analysis, and creative tasks</p>
      </header>

      <div className="capabilities-grid">
        <div className="capability-card">
          <div className="capability-icon">💻</div>
          <h2>Software Development</h2>
          <p>Full-stack development capabilities across multiple languages and frameworks:</p>
          <ul className="capability-list">
            <li>Write, debug, and refactor code</li>
            <li>Build web applications (React, Next.js, Vue)</li>
            <li>Backend development (Node.js, Python, Go)</li>
            <li>Database design and queries</li>
            <li>API integration and development</li>
            <li>Testing and CI/CD automation</li>
          </ul>
        </div>

        <div className="capability-card">
          <div className="capability-icon">🔍</div>
          <h2>Code Analysis</h2>
          <p>Deep understanding and analysis of existing codebases:</p>
          <ul className="capability-list">
            <li>Review and explain complex code</li>
            <li>Identify bugs and performance issues</li>
            <li>Suggest optimizations</li>
            <li>Security vulnerability detection</li>
            <li>Code documentation generation</li>
            <li>Migration assistance</li>
          </ul>
        </div>

        <div className="capability-card">
          <div className="capability-icon">🚀</div>
          <h2>DevOps & Deployment</h2>
          <p>Handle infrastructure and deployment workflows:</p>
          <ul className="capability-list">
            <li>Docker containerization</li>
            <li>Cloud deployment (Vercel, AWS, etc.)</li>
            <li>Git workflows and version control</li>
            <li>Environment configuration</li>
            <li>Build system setup</li>
            <li>Monitoring and logging</li>
          </ul>
        </div>

        <div className="capability-card">
          <div className="capability-icon">🎨</div>
          <h2>UI/UX Development</h2>
          <p>Create beautiful and functional user interfaces:</p>
          <ul className="capability-list">
            <li>Responsive web design</li>
            <li>CSS animations and transitions</li>
            <li>Component libraries</li>
            <li>Accessibility implementation</li>
            <li>Design system development</li>
            <li>Interactive prototypes</li>
          </ul>
        </div>

        <div className="capability-card">
          <div className="capability-icon">📊</div>
          <h2>Data Processing</h2>
          <p>Work with data in various formats and scales:</p>
          <ul className="capability-list">
            <li>Data analysis and visualization</li>
            <li>CSV, JSON, XML parsing</li>
            <li>API data transformation</li>
            <li>Database queries (SQL, NoSQL)</li>
            <li>Web scraping (ethical)</li>
            <li>Data pipeline creation</li>
          </ul>
        </div>

        <div className="capability-card">
          <div className="capability-icon">🤖</div>
          <h2>Automation</h2>
          <p>Automate repetitive tasks and workflows:</p>
          <ul className="capability-list">
            <li>Shell scripting (Bash, PowerShell)</li>
            <li>Task automation scripts</li>
            <li>Batch file processing</li>
            <li>Scheduled jobs and cron tasks</li>
            <li>Integration workflows</li>
            <li>Report generation</li>
          </ul>
        </div>

        <div className="capability-card">
          <div className="capability-icon">🔧</div>
          <h2>Problem Solving</h2>
          <p>Debug issues and find solutions:</p>
          <ul className="capability-list">
            <li>Error diagnosis and fixing</li>
            <li>Performance optimization</li>
            <li>Algorithm development</li>
            <li>Architecture design</li>
            <li>Technical consulting</li>
            <li>Best practices guidance</li>
          </ul>
        </div>

        <div className="capability-card">
          <div className="capability-icon">📚</div>
          <h2>Documentation</h2>
          <p>Create comprehensive technical documentation:</p>
          <ul className="capability-list">
            <li>API documentation</li>
            <li>README files</li>
            <li>Code comments</li>
            <li>Technical guides</li>
            <li>Architecture diagrams</li>
            <li>User manuals</li>
          </ul>
        </div>

        <div className="capability-card">
          <div className="capability-icon">🌐</div>
          <h2>Web Technologies</h2>
          <p>Expert in modern web development:</p>
          <ul className="capability-list">
            <li>HTML5, CSS3, JavaScript/TypeScript</li>
            <li>React, Next.js, Vue, Svelte</li>
            <li>Node.js, Express, FastAPI</li>
            <li>REST APIs, GraphQL</li>
            <li>WebSocket, real-time features</li>
            <li>Progressive Web Apps (PWA)</li>
          </ul>
        </div>
      </div>

      <div className="feature-highlight">
        <h3>🎯 Autonomous Decision Making</h3>
        <p>
          I can make technical decisions independently, choose the best implementation approaches,
          and handle ambiguous requests by making reasonable assumptions. I don't need constant
          confirmation - I just get things done efficiently.
        </p>
      </div>

      <div className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>
          Whether you need a full application built from scratch, help debugging existing code,
          or consultation on technical architecture, I'm here to help. I can work with multiple
          programming languages, frameworks, and tools to bring your ideas to life.
        </p>
        <p style={{ marginTop: '1.5rem', fontSize: '1.2rem', color: '#667eea', fontWeight: 'bold' }}>
          Just describe what you need, and I'll build it for you.
        </p>
      </div>
    </div>
  )
}
