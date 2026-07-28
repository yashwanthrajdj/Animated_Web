export function Footer() {
  return (
    <footer id="contact" className="w-full bg-base text-text-main py-20 px-8 md:px-16 border-t border-glass-border relative z-20 rounded-t-[40px] md:rounded-t-[80px] -mt-10 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16">
        <div className="flex-1">
          <h2 className="text-3xl font-bold tracking-tighter mb-6">VolQen Tech Solutions</h2>
          <p className="text-text-muted max-w-sm mb-8">
            Future-ready digital systems for cloud, software, IT operations, and growth.
          </p>
          <div className="flex flex-col gap-2 text-text-muted">
            <a href="mailto:hello@volqendynamics.com" className="hover:text-accent-cyan transition-colors">hello@volqendynamics.com</a>
            <a href="mailto:founder@volqendynamics.com" className="hover:text-accent-cyan transition-colors">founder@volqendynamics.com</a>
            <a href="tel:+919440808049" className="hover:text-accent-cyan transition-colors">+91 94408 08049</a>
            <a href="tel:+916395565236" className="hover:text-accent-cyan transition-colors">+91 63955 65236</a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div>
            <h4 className="font-bold uppercase tracking-widest mb-4">Services</h4>
            <ul className="flex flex-col gap-2 text-text-muted text-sm">
              <li><a href="#" className="hover:text-accent-cyan">Manage IT Service</a></li>
              <li><a href="#" className="hover:text-accent-cyan">Cloud Computing</a></li>
              <li><a href="#" className="hover:text-accent-cyan">Cyber Security</a></li>
              <li><a href="#" className="hover:text-accent-cyan">Software Develop</a></li>
              <li><a href="#" className="hover:text-accent-cyan">Change Manage</a></li>
              <li><a href="#" className="hover:text-accent-cyan">Consult</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest mb-4">Resources</h4>
            <ul className="flex flex-col gap-2 text-text-muted text-sm">
              <li><a href="#" className="hover:text-accent-cyan">Contact Us</a></li>
              <li><a href="#" className="hover:text-accent-cyan">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent-cyan">Recognitions</a></li>
              <li><a href="#" className="hover:text-accent-cyan flex items-center">Careers <span className="text-accent-cyan ml-2 text-[10px] bg-glass px-2 py-1 rounded-full">NEW</span></a></li>
              <li><a href="#" className="hover:text-accent-cyan">News</a></li>
              <li><a href="#" className="hover:text-accent-cyan">Feedback</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-bold uppercase tracking-widest mb-4">Subscribe</h4>
            <p className="text-text-muted text-sm mb-4">Subscribe to Our Newsletter.</p>
            <div className="flex border border-glass-border rounded-full overflow-hidden">
              <input type="email" placeholder="Enter email" className="bg-transparent px-4 py-3 w-full outline-none text-sm text-text-main" />
              <button className="bg-glass px-6 hover:text-accent-cyan transition-colors">→</button>
            </div>
            <label className="flex items-start gap-2 mt-4 text-xs text-text-muted cursor-pointer group">
              <input type="checkbox" className="mt-1 accent-accent-cyan" />
              <span className="group-hover:text-text-main transition-colors">agree to our Terms & Condition?</span>
            </label>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-glass-border flex flex-col md:flex-row justify-between items-center text-xs text-text-muted">
        <p>VolQen © 2026. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-accent-cyan">Privacy & Policy</a>
          <span>·</span>
          <a href="#" className="hover:text-accent-cyan">Terms & Condition</a>
        </div>
      </div>
    </footer>
  );
}
