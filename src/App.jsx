
import { useMemo, useState } from "react";
import {
  Search, MapPin, Briefcase, Bookmark, BookmarkCheck,
  Clock, ArrowUpRight, Menu, X, Building2, SlidersHorizontal,
  Users, TrendingUp, Globe
} from "lucide-react";
import "./App.css";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore, India",
    type: "Full Time",
    category: "Technology",
    salary: "₹8 - 15 LPA",
    posted: "2 days ago",
    description: "Build beautiful and responsive user interfaces using React and modern web technologies.",
    logo: "G",
    color: "#4285F4",
    featured: true
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "Amazon",
    location: "Hyderabad, India",
    type: "Full Time",
    category: "Technology",
    salary: "₹10 - 18 LPA",
    posted: "1 day ago",
    description: "Develop scalable backend services and APIs using Node.js and database technologies.",
    logo: "A",
    color: "#F59E0B",
    featured: true
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Adobe",
    location: "Remote",
    type: "Remote",
    category: "Design",
    salary: "₹6 - 12 LPA",
    posted: "3 days ago",
    description: "Create intuitive digital experiences through research, wireframes and visual design.",
    logo: "A",
    color: "#E53935",
    featured: false
  },
  {
    id: 4,
    title: "Data Analyst",
    company: "Microsoft",
    location: "Hyderabad, India",
    type: "Full Time",
    category: "Data Science",
    salary: "₹7 - 14 LPA",
    posted: "Today",
    description: "Analyze business data and create meaningful reports and dashboards.",
    logo: "M",
    color: "#0086D6",
    featured: true
  },
  {
    id: 5,
    title: "Digital Marketing Executive",
    company: "Flipkart",
    location: "Mumbai, India",
    type: "Full Time",
    category: "Marketing",
    salary: "₹4 - 8 LPA",
    posted: "4 days ago",
    description: "Plan and execute digital marketing campaigns across multiple platforms.",
    logo: "F",
    color: "#2874F0",
    featured: false
  },
  {
    id: 6,
    title: "Junior React Developer",
    company: "Infosys",
    location: "Pune, India",
    type: "Internship",
    category: "Technology",
    salary: "₹3 - 5 LPA",
    posted: "5 days ago",
    description: "Work with experienced developers to build modern React applications.",
    logo: "I",
    color: "#007CC3",
    featured: false
  }
];

const categories = [
  "All Jobs",
  "Technology",
  "Design",
  "Data Science",
  "Marketing"
];

function App() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("All Jobs");
  const [savedJobs, setSavedJobs] = useState([]);
  const [showSaved, setShowSaved] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        `${job.title} ${job.company} ${job.description}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesLocation = job.location
        .toLowerCase()
        .includes(location.toLowerCase());

      const matchesCategory =
        category === "All Jobs" || job.category === category;

      const matchesSaved =
        !showSaved || savedJobs.includes(job.id);

      return matchesSearch && matchesLocation &&
        matchesCategory && matchesSaved;
    });
  }, [search, location, category, showSaved, savedJobs]);

  const toggleSave = (id) => {
    setSavedJobs((previous) =>
      previous.includes(id)
        ? previous.filter((jobId) => jobId !== id)
        : [...previous, id]
    );
  };

  const scrollToJobs = () => {
    document.getElementById("jobs")?.scrollIntoView({
      behavior: "smooth"
    });
    setMobileMenu(false);
  };

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">
            <Briefcase size={23} />
          </span>
          <span>Job<span className="brand-highlight">Collection</span></span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle menu"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
          <a href="#jobs" onClick={scrollToJobs}>Find Jobs</a>
          <a href="#about" onClick={() => setMobileMenu(false)}>About</a>
        </nav>

        <div className="nav-actions">
          <button
            className="saved-nav"
            onClick={() => {
              setShowSaved(!showSaved);
              scrollToJobs();
            }}
          >
            <Bookmark size={17} />
            Saved ({savedJobs.length})
          </button>
          <a className="login-button" href="mailto:contact@jobcollection.example">
            Contact Us
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="hero-badge">
              <TrendingUp size={15} />
              Your career journey starts here
            </div>

            <h1>
              Find your <span>dream job</span><br />
              and build your future.
            </h1>

            <p className="hero-description">
              Discover exciting opportunities from leading companies.
              Find a career that matches your skills and ambitions.
            </p>

            <form
              className="search-box"
              onSubmit={(e) => {
                e.preventDefault();
                setShowSaved(false);
                scrollToJobs();
              }}
            >
              <div className="search-field">
                <Search size={20} />
                <input
                  placeholder="Job title or company"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="search-divider" />

              <div className="search-field">
                <MapPin size={20} />
                <input
                  placeholder="City or location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <button className="search-button" type="submit">
                Search Jobs
              </button>
            </form>

            <div className="popular-searches">
              <span>Popular:</span>
              {["React Developer", "Designer", "Data Analyst"].map((term) => (
                <button
                  key={term}
                  onClick={() => {
                    setSearch(term);
                    setShowSaved(false);
                    scrollToJobs();
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          <div className="hero-decoration">
            <div className="hero-card">
              <div className="hero-card-top">
                <div className="hero-card-icon">
                  <Briefcase size={26} />
                </div>
                <span className="live-tag">New opportunities</span>
              </div>
              <h3>Your next opportunity awaits</h3>
              <p>Explore jobs that move your career forward.</p>
              <div className="hero-card-footer">
                <Users size={17} />
                <span>Discover your potential</span>
              </div>
            </div>
            <div className="floating-icon floating-one">
              <TrendingUp size={25} />
            </div>
            <div className="floating-icon floating-two">
              <Globe size={24} />
            </div>
          </div>
        </section>

        <section className="stats-section">
          <div className="stat-item">
            <Briefcase />
            <div><strong>500+</strong><span>Job Opportunities</span></div>
          </div>
          <div className="stat-item">
            <Building2 />
            <div><strong>100+</strong><span>Companies</span></div>
          </div>
          <div className="stat-item">
            <Users />
            <div><strong>1,000+</strong><span>Job Seekers</span></div>
          </div>
          <div className="stat-item">
            <TrendingUp />
            <div><strong>50+</strong><span>New Jobs Weekly</span></div>
          </div>
        </section>

        <section className="jobs-section" id="jobs">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">CAREER OPPORTUNITIES</span>
              <h2>{showSaved ? "Your Saved Jobs" : "Explore Latest Jobs"}</h2>
              <p>
                {showSaved
                  ? "All your bookmarked opportunities in one place."
                  : "Find the right opportunity for your next career move."}
              </p>
            </div>
            <button
              className="view-all"
              onClick={() => {
                setShowSaved(false);
                setCategory("All Jobs");
                setSearch("");
                setLocation("");
              }}
            >
              View All Jobs <ArrowUpRight size={17} />
            </button>
          </div>

          <div className="filter-row">
            <div className="category-filters">
              {categories.map((item) => (
                <button
                  key={item}
                  className={category === item ? "filter-chip active" : "filter-chip"}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <span className="results-count">
              <SlidersHorizontal size={15} />
              {filteredJobs.length} jobs found
            </span>
          </div>

          <div className="jobs-grid">
            {filteredJobs.map((job) => (
              <article className="job-card" key={job.id}>
                <div className="job-card-top">
                  <div
                    className="company-logo"
                    style={{ backgroundColor: job.color }}
                  >
                    {job.logo}
                  </div>
                  <div className="job-top-right">
                    {job.featured && <span className="featured-tag">Featured</span>}
                    <button
                      className="bookmark-button"
                      onClick={() => toggleSave(job.id)}
                      aria-label="Save job"
                    >
                      {savedJobs.includes(job.id)
                        ? <BookmarkCheck color="#2563eb" />
                        : <Bookmark />}
                    </button>
                  </div>
                </div>

                <div className="job-company">{job.company}</div>
                <h3>{job.title}</h3>
                <p className="job-description">{job.description}</p>

                <div className="job-tags">
                  <span><MapPin size={14} />{job.location}</span>
                  <span><Clock size={14} />{job.type}</span>
                </div>

                <div className="job-card-bottom">
                  <div>
                    <strong>{job.salary}</strong>
                    <small>{job.posted}</small>
                  </div>
                  <button
                    className="apply-button"
                    onClick={() => alert("Application feature will be connected to the backend soon!")}
                  >
                    Apply Now <ArrowUpRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="empty-state">
              <Briefcase size={40} />
              <h3>No jobs found</h3>
              <p>Try changing your search or category filters.</p>
              <button
                className="search-button"
                onClick={() => {
                  setSearch("");
                  setLocation("");
                  setCategory("All Jobs");
                  setShowSaved(false);
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        <section className="cta-section" id="about">
          <div>
            <span>READY FOR YOUR NEXT STEP?</span>
            <h2>Your dream career is closer than you think.</h2>
            <p>Explore opportunities and take the next step in your career.</p>
          </div>
          <button onClick={scrollToJobs}>
            Explore Jobs <ArrowUpRight size={18} />
          </button>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-icon"><Briefcase size={20} /></span>
          <span>Job<span className="brand-highlight">Collection</span></span>
        </a>
        <p>Connecting talent with opportunity.</p>
        <span>© 2026 Job Collection. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;


