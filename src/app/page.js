export default function Home() {
  return (
    <>
      {/* Full-screen Hero */}
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-6">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tighter">
            ReazLab
          </h1>
          <p className="text-2xl md:text-4xl text-purple-200 mb-10">
            We build AI that makes your competitors look stupid
          </p>
          <p className="text-lg md:text-xl text-purple-300">
            At ReazLab, we specialize in creating cutting-edge AI solutions that give your business a competitive edge. Our team of experts is dedicated to developing innovative technologies that drive growth and efficiency. With our expertise in machine learning, natural language processing, computer vision, and more, we can help you achieve your goals and stay ahead of the competition. Contact us today to learn how we can help take your business to new heights!
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#contact" className="bg-white text-slate-900 px-10 py-5 text-xl font-bold rounded-full hover:bg-purple-300 transition">
              Build My AI Now →
            </a>
            <a href="https://tools.reazlab.com" className="border-2 border-white text-white px-10 py-5 text-xl font-bold rounded-full hover:bg-white hover:text-slate-900 transition">
              See Ready Tools
            </a>            
          </div>
        </div>
      </div>

      {/* Three killer cards */}
      <div className = "py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          <div className="bg-gradient-to-b from-purple-800 to-black p-10 rounded-2xl border border-purple-500 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">Custom AI Products</h3>
            <p className="text-purple-200 text-lg">Chatbots, RAG agents, voice AI — shipped in days, not months.</p>
            <a href="#contact" className="mt-6 inline-block text-purple-400 font-bold hover:underline">Get Quote →</a>
          </div>

          <div className="bg-gradient-to-b from-blue-800 to-black p-10 rounded-2xl border border-blue-500 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">AI Tutorials & Courses</h3>
            <p className="text-blue-200 text-lg">From zero to production-grade AI engineer — my exact playbook.</p>
            <a href="https://learn.reazlab.com" className="mt-6 inline-block text-blue-400 font-bold hover:underline">Start Learning →</a>
          </div>

          <div className="bg-gradient-to-b from-green-800 to-black p-10 rounded-2xl border border-green-500 text-center">
            <h3 className="text-3xl font-bold text-white mb-4">Ready-Made Tools</h3>
            <p className="text-green-200 text-lg">Buy once, use forever — PDF chat, WhatsApp bots, YouTube summarizers.</p>
            <a href="https://tools.reazlab.com" className="mt-6 inline-block text-green-400 font-bold hover:underline">Browse Tools →</a>
          </div>
        </div>
      </div>

      {/* Simple contact footer */}
      <div id="contact" className="py-20 bg-slate-900 text-center">
        <p className="text-3xl text-white mb-6">Ready? Let’s make you money with AI.</p>
        <a href="mailto:hello@reazlab.com" className="text-2xl text-purple-400 underline">
          hello@reazlab.com
        </a>
      </div>
    </>
    
  );
}
