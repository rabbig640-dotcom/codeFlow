import React from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";

const Features = () => {
  return (
    <section
      id="feature"
      className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
              Your Complete Development{" "}
            </span>
            <br />
            <span className="bg-gradient-to-b from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Workflow
            </span>
          </h2>
        </div>
        <div className="space-y-16 sm:space-y-60 lg:space-y-32">
          {features.map((feature, key) => (
            <div
              key={key}
              className={`flex flex-col lg:flex-row items-center gap-8 sm:gap-12 ${feature.imagePosition === "right" ? "lg:flex-row-reverse" : ""}`}
            >
              {/* code section */}
              <div className="flex-1 w-full">
                <div className="relative group">
                  <div className="relative bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-2xl border border-gray-700/50">
                    {/* ide interface */}
                    <div className="bg-gray-950 rounded-lg p-3 sm:p-4 font-mono text-xs sm:text-sm">
                      <div className="flex items-center space-x-1 sm:space-x-2 mb-3 sm:mb-4">
                        <div className="flex items-center space-x-1 sm:space-x-2">
                          <div className="h-2 w-2 sm:h-3 sm:w-3 rounded-full bg-red-500"></div>
                          <div className="h-2 w-2 sm:h-3 sm:w-3 rounded-full bg-yellow-500"></div>
                          <div className="h-2 w-2 sm:h-3 sm:w-3 rounded-full bg-green-500"></div>
                        </div>
                        <span className="text-gray-400 ml-2 sm:ml-4 text-xs sm:text-sm">
                          {feature.title}
                        </span>
                      </div>
                      <SyntaxHighlighter
                        language="javascript"
                        style={nightOwl}
                        customStyle={{
                          margin: 0,
                          background:"transparent",
                          borderRadius: "8px",
                          fontSize: "0.75rem",
                          lineHeight: "1.4",
                          height: "100%",
                          
                        }}
                        wrapLines={true}
                      >
                        {feature.codeSnippet}
                      </SyntaxHighlighter>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-1 w-full">
                        <div className="max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                          <h3 className="text-4xl sm:text-3xl lg:text-4xl mb-4 sm:mb-6 font-bold text-white">{feature.title}</h3>
                          <p className="text-gray-300 text-base sm:text-lg leading-relaxed ">{feature.description}</p>
                        </div>
            </div>
            </div>
            
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

const features = [
  {
    title: "AI Code Completion",
    description:
      "Intelligent code suggestions powered by advanced AI that learns from your coding patterns. Get real-time assistance with syntax, logic, and best practices.",
    codeSnippet: `function handleSubmit() {
  // AI suggests next line
  const data = await fetch("/api/submit")
  // Auto-completed by AI
}`,
    imagePosition: "left",
  },
  {
    title: "Automated Testing",
    description:
      "Generate comprehensive test suites automatically. Our AI analyzes your code and creates unit tests, integration tests, and edge case coverage.",
    codeSnippet: `describe("User Authentication", () => {
  // Auto-generated tests
  it("should login successfully", () => {
    // Test implementation
  })
})`,
    imagePosition: "right",
  },
  {
    title: "Smart Debugging",
    description:
      "Identify and fix bugs before they reach production. AI-powered error detection and resolution suggestions help you debug faster.",
    codeSnippet: `// AI suggests fix:
const result = await processData(input)
// Fixed: Added await keyword`,
    imagePosition: "left",
  },
];
