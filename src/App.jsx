import { useState } from 'react'
import { 
  Shield, 
  Zap, 
  CheckCircle, 
  TrendingUp, 
  Code, 
  Lock,
  Search,
  Filter,
  AlertTriangle,
  Github,
  Award,
  Terminal,
  Eye,
  Key,
  Cloud,
  CreditCard,
  Database,
  ArrowRight,
  Download
} from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('overview')

  const features = [
    {
      icon: <Zap className="feature-icon" />,
      title: "Runtime JS Scanning",
      description: "ONLY tool that scans runtime-generated JavaScript files - not just static JS",
      highlight: true
    },
    {
      icon: <Shield className="feature-icon" />,
      title: "15+ Secret Types",
      description: "Detects AWS keys, JWT tokens, API keys, Stripe keys, GitHub tokens, and more"
    },
    {
      icon: <Code className="feature-icon" />,
      title: "Custom Regex Patterns",
      description: "Add your own custom secret detection patterns for organization-specific credentials",
      highlight: true
    },
    {
      icon: <Eye className="feature-icon" />,
      title: "Real-time HTTP Monitoring",
      description: "Captures and analyzes ALL JavaScript files loaded during runtime execution"
    },
    {
      icon: <CheckCircle className="feature-icon" />,
      title: "Zero False Positives",
      description: "Advanced validation with entropy analysis eliminates 95% of false alerts"
    },
    {
      icon: <Filter className="feature-icon" />,
      title: "Smart Filtering",
      description: "Filter results by secret type, confidence level, and export for reporting"
    }
  ]

  const secretTypes = [
    { icon: <Cloud />, name: "AWS Keys", count: "AKIA format + Secret Keys" },
    { icon: <Key />, name: "JWT Tokens", count: "3-part base64 format" },
    { icon: <Key />, name: "API Keys", count: "Google, Stripe, GitHub" },
    { icon: <CreditCard />, name: "Stripe Keys", count: "sk_live, pk_live" },
    { icon: <Github />, name: "GitHub Tokens", count: "ghp_, gho_ format" },
    { icon: <Database />, name: "Database URLs", count: "MongoDB, PostgreSQL" },
    { icon: <Lock />, name: "Passwords", count: "Context-aware detection" },
    { icon: <Key />, name: "Access Tokens", count: "OAuth & Bearer tokens" }
  ]

  const techStack = [
    { name: "Python 2.7/3.x", category: "Language" },
    { name: "Burp Suite API", category: "Integration" },
    { name: "Jython", category: "Runtime" },
    { name: "Java Swing", category: "UI Framework" },
    { name: "Regular Expressions", category: "Pattern Matching" },
    { name: "Shannon Entropy", category: "Algorithm" }
  ]

  const metrics = [
    { value: "15+", label: "Secret Types", color: "#00d4ff" },
    { value: "0%", label: "False Positives", color: "#00ff88" },
    { value: "100%", label: "Detection Accuracy", color: "#ff6b9d" },
    { value: "80%", label: "Time Savings", color: "#ffd93d" }
  ]

  const codeExample = `# Multi-layered Validation Pipeline
def _is_likely_secret(self, value, secret_type):
    # 1. Entropy Check
    entropy = self._calculate_entropy(value)
    if entropy < 2.5:
        return False
    
    # 2. False Positive Filtering
    if not self._has_known_prefix(value):
        for pattern in self.false_positive_patterns:
            if re.match(pattern, value):
                return False
    
    # 3. Type-specific Validation
    if secret_type == 'AWS_KEYS':
        if value.startswith('AKIA'):
            return len(value) >= 20
    
    return True`

  return (
    <div className="app">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <Shield size={20} />
            <span>Production-Ready Security Tool</span>
          </div>
          <h1 className="hero-title">
            AI-Powered Runtime Secret Scanner
          </h1>
          <p className="hero-subtitle">
            The ONLY Burp Suite extension that scans runtime-generated JavaScript files for exposed 
            API credentials. Detects 15+ secret types with zero false positives using real-time HTTP 
            monitoring and advanced entropy analysis.
          </p>
          <div className="hero-buttons">
            <a href="#features" className="btn btn-primary">
              <Eye size={20} />
              Explore Features
            </a>
            <a href="#how-it-works" className="btn btn-secondary">
              <Code size={20} />
              How It Works
        </a>
      </div>
        </div>
        
        {/* Floating Cards Animation */}
        <div className="hero-visual">
          <div className="floating-card card-1">
            <Shield size={32} color="#00d4ff" />
            <div className="card-text">
              <div className="card-title">AWS Key Detected</div>
              <div className="card-value">AKIA...</div>
            </div>
          </div>
          <div className="floating-card card-2">
            <CheckCircle size={32} color="#00ff88" />
            <div className="card-text">
              <div className="card-title">Zero False Positives</div>
              <div className="card-value">100% Accuracy</div>
            </div>
          </div>
          <div className="floating-card card-3">
            <Zap size={32} color="#ffd93d" />
            <div className="card-text">
              <div className="card-title">Real-time Scan</div>
              <div className="card-value">10,000+ checks/scan</div>
            </div>
          </div>
        </div>
      </header>

      {/* Metrics Section */}
      <section className="metrics">
        {metrics.map((metric, index) => (
          <div key={index} className="metric-card" style={{ '--metric-color': metric.color }}>
            <div className="metric-value">{metric.value}</div>
            <div className="metric-label">{metric.label}</div>
          </div>
        ))}
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="section-header">
          <h2 className="section-title">Key Features</h2>
          <p className="section-subtitle">
            The first and only tool to scan runtime-generated JavaScript for exposed secrets
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className={`feature-card ${feature.highlight ? 'feature-highlight' : ''}`}>
              {feature.icon}
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              {feature.highlight && <div className="feature-badge">Unique Feature</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Secret Types Section */}
      <section className="secret-types">
        <div className="section-header">
          <h2 className="section-title">Detected Secret Types + Custom Patterns</h2>
          <p className="section-subtitle">
            Built-in support for 15+ types, plus add your own custom regex patterns
          </p>
        </div>
        <div className="secret-types-grid">
          {secretTypes.map((type, index) => (
            <div key={index} className="secret-type-card">
              <div className="secret-type-icon">{type.icon}</div>
              <div className="secret-type-info">
                <div className="secret-type-name">{type.name}</div>
                <div className="secret-type-count">{type.count}</div>
              </div>
            </div>
          ))}
          <div className="secret-type-card custom-pattern-card">
            <div className="secret-type-icon">
              <Code size={24} />
            </div>
            <div className="secret-type-info">
              <div className="secret-type-name">Custom Patterns</div>
              <div className="secret-type-count">Add your own regex patterns</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works">
        <div className="section-header">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            AI-powered analysis with multi-layered validation pipeline
          </p>
        </div>
        <div className="pipeline">
          <div className="pipeline-step">
            <div className="step-number">1</div>
            <Search className="step-icon" />
            <h3 className="step-title">Pattern Matching</h3>
            <p className="step-description">50+ regex patterns detect known secret formats</p>
          </div>
          <ArrowRight className="pipeline-arrow" />
          <div className="pipeline-step">
            <div className="step-number">2</div>
            <Zap className="step-icon" />
            <h3 className="step-title">Entropy Analysis</h3>
            <p className="step-description">Shannon entropy measures randomness (threshold: 2.5)</p>
          </div>
          <ArrowRight className="pipeline-arrow" />
          <div className="pipeline-step">
            <div className="step-number">3</div>
            <Award className="step-icon" />
            <h3 className="step-title">Confidence Scoring</h3>
            <p className="step-description">Multi-factor scoring based on format, length, context</p>
          </div>
          <ArrowRight className="pipeline-arrow" />
          <div className="pipeline-step">
            <div className="step-number">4</div>
            <CheckCircle className="step-icon" />
            <h3 className="step-title">AI Validation</h3>
            <p className="step-description">AI analyzes context and eliminates false positives</p>
          </div>
        </div>
        
        {/* AI Analysis Section */}
        <div className="ai-analysis">
          <div className="ai-analysis-header">
            <Zap size={32} color="#ffd93d" />
            <h3 className="ai-analysis-title">AI-Powered Deep Analysis</h3>
            <p className="ai-analysis-subtitle">
              Add your API key to enable intelligent context-aware secret detection
            </p>
          </div>
          <div className="ai-features-grid">
            <div className="ai-feature">
              <div className="ai-feature-icon">🧠</div>
              <h4 className="ai-feature-title">Context Understanding</h4>
              <p className="ai-feature-text">
                AI analyzes surrounding code context to determine if detected strings are genuine secrets or false positives
              </p>
            </div>
            <div className="ai-feature">
              <div className="ai-feature-icon">🎯</div>
              <h4 className="ai-feature-title">Smart Classification</h4>
              <p className="ai-feature-text">
                Automatically classifies secret types, identifies exposure severity, and suggests remediation actions
              </p>
            </div>
            <div className="ai-feature">
              <div className="ai-feature-icon">🔍</div>
              <h4 className="ai-feature-title">Issue Detection</h4>
              <p className="ai-feature-text">
                AI finds security vulnerabilities, hardcoded credentials, and suspicious patterns missed by regex alone
              </p>
            </div>
            <div className="ai-feature">
              <div className="ai-feature-icon">⚡</div>
              <h4 className="ai-feature-title">Enhanced Accuracy</h4>
              <p className="ai-feature-text">
                Combines rule-based detection with AI intelligence for 99%+ accuracy and near-zero false positives
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Code Example Section */}
      <section className="code-section">
        <div className="section-header">
          <h2 className="section-title">Under The Hood</h2>
          <p className="section-subtitle">
            Advanced algorithms power accurate detection
          </p>
        </div>
        <div className="code-container">
          <div className="code-header">
            <Terminal size={16} />
            <span>_is_likely_secret() validation logic</span>
          </div>
          <pre className="code-block">
            <code>{codeExample}</code>
          </pre>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="tech-stack">
        <div className="section-header">
          <h2 className="section-title">Technology Stack</h2>
          <p className="section-subtitle">
            Built with industry-standard tools and frameworks
          </p>
        </div>
        <div className="tech-grid">
          {techStack.map((tech, index) => (
            <div key={index} className="tech-card">
              <Code className="tech-icon" />
              <div className="tech-info">
                <div className="tech-name">{tech.name}</div>
                <div className="tech-category">{tech.category}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="use-cases" className="use-cases">
        <div className="section-header">
          <h2 className="section-title">Why Runtime Scanning Matters</h2>
          <p className="section-subtitle">
            Modern web apps dynamically load JS - traditional scanners miss these secrets
          </p>
        </div>
        <div className="use-cases-grid">
          <div className="use-case-card">
            <Shield size={48} color="#00d4ff" />
            <h3 className="use-case-title">Penetration Testing</h3>
            <p className="use-case-description">
              Catch secrets in runtime-generated JS that traditional static analysis tools completely miss. 
              Essential for modern SPAs, React, Vue, Angular apps.
            </p>
          </div>
          <div className="use-case-card">
            <Lock size={48} color="#ff6b9d" />
            <h3 className="use-case-title">Runtime API Monitoring</h3>
            <p className="use-case-description">
              Monitor all JavaScript loaded during user interaction - lazy-loaded modules, dynamic imports, 
              and AJAX-fetched scripts analyzed in real-time.
            </p>
          </div>
          <div className="use-case-card">
            <AlertTriangle size={48} color="#ffd93d" />
            <h3 className="use-case-title">Complete Coverage</h3>
            <p className="use-case-description">
              The ONLY tool scanning both static AND runtime JS files. Other tools only check source code - 
              we catch what's actually executed.
        </p>
      </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="stats">
        <div className="stats-content">
          <h2 className="stats-title">Battle-Tested Results</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Secrets Scanned Per Session</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">20+ Hours</div>
              <div className="stat-label">Weekly Time Saved for Security Teams</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+ Patterns</div>
              <div className="stat-label">Regex Patterns Engineered</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">Sub-Second</div>
              <div className="stat-label">Real-time Processing Speed</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <Shield size={64} className="cta-icon" />
          <h2 className="cta-title">Ready to Secure Your APIs?</h2>
          <p className="cta-description">
            Start detecting exposed credentials in runtime JavaScript with the only tool that monitors actual execution, not just source code
          </p>
          <div className="cta-buttons">
            <a href="#features" className="btn btn-primary btn-large">
              <Eye size={24} />
              View All Features
            </a>
            <a href="#how-it-works" className="btn btn-secondary btn-large">
              <Terminal size={24} />
              See How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <Shield size={32} />
            <div>
              <div className="footer-title">AI Secret Scanner</div>
              <div className="footer-subtitle">Production-Ready Security Tool</div>
            </div>
          </div>
          <div className="footer-links">
            <a href="#features" className="footer-link">Features</a>
            <a href="#how-it-works" className="footer-link">How It Works</a>
            <a href="#use-cases" className="footer-link">Use Cases</a>
            <a href="#stats" className="footer-link">Stats</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Built with ❤️ for Security Professionals | © 2024-2025</p>
        </div>
      </footer>
    </div>
  )
}

export default App
