

export function ContactSection() {
  return (
    <section id="contact" className="relative w-full py-40 bg-base text-text-main z-20 overflow-hidden rounded-t-[40px] md:rounded-t-[80px] -mt-10 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] border-t border-glass-border">
      <div className="max-w-7xl mx-auto px-8 md:px-16 relative z-10">
        <h2 className="text-sm font-bold tracking-widest uppercase mb-16 text-text-muted">Contact Us</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column: Form */}
          <div>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 text-text-main leading-tight">
              Let’s Build Something Reliable Together.
            </h3>
            <p className="text-text-muted text-lg mb-12 max-w-md">
              Tell us about your business, and our team will help you choose the right digital solution.
            </p>
            
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-text-muted font-bold">Full Name *</label>
                <input type="text" className="bg-transparent border-b border-glass-border py-4 outline-none focus:border-accent-cyan transition-colors text-text-main" required />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-text-muted font-bold">Email Address *</label>
                <input type="email" className="bg-transparent border-b border-glass-border py-4 outline-none focus:border-accent-cyan transition-colors text-text-main" required />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-text-muted font-bold">Phone Number *</label>
                <input type="tel" className="bg-transparent border-b border-glass-border py-4 outline-none focus:border-accent-cyan transition-colors text-text-main" required />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-text-muted font-bold">Select Service *</label>
                <select className="bg-transparent border-b border-glass-border py-4 outline-none focus:border-accent-cyan transition-colors text-text-main appearance-none cursor-pointer" required defaultValue="">
                  <option value="" disabled>Choose service</option>
                  <option value="cloud" className="bg-base text-text-main">Cloud Computing</option>
                  <option value="it" className="bg-base text-text-main">Managed IT Services</option>
                  <option value="software" className="bg-base text-text-main">Software Development</option>
                  <option value="cybersecurity" className="bg-base text-text-main">Cybersecurity Solutions</option>
                  <option value="network" className="bg-base text-text-main">Network Infrastructure</option>
                  <option value="consulting" className="bg-base text-text-main">IT Consulting & Strategy</option>
                  <option value="automation" className="bg-base text-text-main">Automation & Workflow</option>
                  <option value="website" className="bg-base text-text-main">Website & Ecommerce</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-text-muted font-bold">Message *</label>
                <textarea rows={4} className="bg-transparent border-b border-glass-border py-4 outline-none focus:border-accent-cyan transition-colors text-text-main resize-none" required></textarea>
              </div>
              
              <button type="submit" className="mt-8 bg-text-main text-base text-xs font-bold uppercase tracking-widest py-5 rounded-full hover:bg-accent-cyan hover:text-base hover:shadow-[0_0_20px_rgba(0,240,255,0.5)] transition-all duration-300">
                Send Message
              </button>
            </form>
          </div>

          {/* Right Column: Info */}
          <div className="flex flex-col gap-12 lg:pl-16">
            <div className="glass-panel p-10 rounded-[30px] border border-glass-border">
              <h4 className="text-xs font-bold tracking-widest uppercase mb-4 text-text-muted">Email</h4>
              <div className="flex flex-col gap-2">
                <a href="mailto:hello@volqendynamics.com" className="text-lg hover:text-accent-cyan transition-colors">hello@volqendynamics.com</a>
                <a href="mailto:founder@volqendynamics.com" className="text-lg hover:text-accent-cyan transition-colors">founder@volqendynamics.com</a>
              </div>
            </div>
            
            <div className="glass-panel p-10 rounded-[30px] border border-glass-border">
              <h4 className="text-xs font-bold tracking-widest uppercase mb-4 text-text-muted">Phone</h4>
              <div className="flex flex-col gap-2">
                <a href="tel:+919440808049" className="text-lg hover:text-accent-cyan transition-colors">+91 94408 08049</a>
                <a href="tel:+916395565236" className="text-lg hover:text-accent-cyan transition-colors">+91 63955 65236</a>
              </div>
            </div>
            
            <div className="glass-panel p-10 rounded-[30px] border border-glass-border">
              <h4 className="text-xs font-bold tracking-widest uppercase mb-4 text-text-muted">Location</h4>
              <p className="text-lg">Bengaluru, India</p>
            </div>
            
            <div className="glass-panel p-10 rounded-[30px] border border-glass-border">
              <h4 className="text-xs font-bold tracking-widest uppercase mb-4 text-text-muted">Hours</h4>
              <p className="text-lg">Mon-Fri, 9 AM - 6 PM</p>
            </div>
            
            <div className="mt-8 p-10 border border-accent-cyan rounded-[30px] relative overflow-hidden group">
              <div className="absolute inset-0 bg-accent-cyan opacity-10 group-hover:opacity-20 transition-opacity"></div>
              <h4 className="text-2xl font-bold tracking-tight mb-4 text-accent-cyan">Book a Free Consultation</h4>
              <p className="text-text-muted mb-8">Plan your next website, cloud, or IT system with VolQen.</p>
              <button className="bg-accent-cyan text-base text-xs font-bold uppercase tracking-widest py-4 px-8 rounded-full hover:shadow-[0_0_20px_rgba(0,240,255,0.5)] transition-all duration-300">
                Schedule a Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
