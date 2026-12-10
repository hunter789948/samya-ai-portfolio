
import { Sparkles, Cpu, Layers3, Compass, ArrowUpRight } from "lucide-react";

const suggestions = [
  {
    icon: Sparkles,
    title: "Who is Samyadeep?",
    description: "Discover his background, journey and interests.",
    prompt: "Who is Samyadeep?"
  },
  {
    icon: Cpu,
    title: "Technical Stack",
    description: "Explore his technologies, tools and skills.",
    prompt: "What technologies does Samyadeep know?"
  },
  {
    icon: Layers3,
    title: "Featured Projects",
    description: "Take a look at his development projects.",
    prompt: "Tell me about Samyadeep's projects."
  },
  {
    icon: Compass,
    title: "Career Vision",
    description: "Learn about his ambitions and future goals.",
    prompt: "What are Samyadeep's career goals?"
  }
];

export default function WelcomeScreen({ onPromptSelect }) {
  return (
    <section className="welcome-screen">

      <div className="welcome-badge">
        <span className="badge-dot" />
        PERSONAL AI REPRESENTATIVE
      </div>

      <div className="welcome-heading">
        <h1>
          Hello, I'm{" "}
          <span className="gradient-text">Samya AI.</span>
        </h1>

        <h2>Curious about Samyadeep?</h2>

        <p>
          I'm his AI representative. Ask me anything about
          his journey, education, technical skills, projects,
          interests or professional background.
        </p>
      </div>

      <div className="profile-highlights" aria-label="Profile highlights">
        <div>
          <strong>Frontend</strong>
          <span>Developer</span>
        </div>
        <div>
          <strong>BCA</strong>
          <span>Data Science</span>
        </div>
        <div>
          <strong>4+</strong>
          <span>Core projects</span>
        </div>
      </div>

      <div className="suggestion-grid">
        {suggestions.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              className="suggestion-card"
              onClick={() => onPromptSelect(item.prompt)}
            >
              <div className="suggestion-top">
                <span className="suggestion-icon">
                  <Icon size={19} />
                </span>

                <ArrowUpRight
                  size={17}
                  className="suggestion-arrow"
                />
              </div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </button>
          );
        })}
      </div>

    </section>
  );
}
