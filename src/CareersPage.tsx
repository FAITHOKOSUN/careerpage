import { useState } from 'react';
import { Search, MapPin, Briefcase, Clock, ArrowRight } from 'lucide-react';

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  experience: string;
  type: string;
  postedDays: number;
}

const CareersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');

  const jobs = [
    {
      id: '1',
      title: 'Marketing Manager (Care Sector)',
      department: 'Marketing',
      location: 'Lagos Office',
      experience: '4-5 Years',
      type: 'Full Time',
      postedDays: 4
    },
    {
      id: '2',
      title: 'Managing Director (Care Sector)',
      department: 'Management',
      location: 'Lagos Office',
      experience: '4-5 Years',
      type: 'Full Time',
      postedDays: 4
    },
    {
      id: '3',
      title: 'Customer Service Representative',
      department: 'Customer Support',
      location: 'Lagos Office',
      experience: '4-5 Years',
      type: 'Full Time',
      postedDays: 4
    },
    {
      id: '4',
      title: 'Recruiter (Care Sector)',
      department: 'Human Resources',
      location: 'Lagos Office',
      experience: '4-5 Years',
      type: 'Full Time',
      postedDays: 4
    },
    {
      id: '5',
      title: 'Sales Representative',
      department: 'Sales',
      location: 'Lagos Office',
      experience: '4-5 Years',
      type: 'Full Time',
      postedDays: 4
    },
    {
      id: '6',
      title: 'Full Stack Developer',
      department: 'Development',
      location: 'Freelance',
      experience: '4-5 Years',
      type: 'Full Time',
      postedDays: 4
    }
  ];

  const departments = ['all', ...Array.from(new Set(jobs.map(job => job.department)))];
  const locations = ['all', ...Array.from(new Set(jobs.map(job => job.location)))];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || job.department === selectedDepartment;
    const matchesLocation = selectedLocation === 'all' || job.location === selectedLocation;
    return matchesSearch && matchesDepartment && matchesLocation;
  });

  const groupedJobs: Record<string, Job[]> = filteredJobs.reduce((acc, job) => {
    if (!acc[job.department]) {
      acc[job.department] = [];
    }
    acc[job.department].push(job);
    return acc;
  }, {} as Record<string, Job[]>);

  return (
    <div style={{ backgroundColor: '#F8F9FA', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 50%, #0369A1 100%)',
        padding: '80px 20px',
        textAlign: 'center',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
          <p style={{
            fontSize: '14px',
            fontWeight: '700',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '20px',
            color: '#6EE7B7'
          }}>
            WE ARE HIRING
          </p>
          <h1 style={{
            fontSize: 'clamp(32px, 6vw, 52px)',
            fontWeight: '700',
            marginBottom: '24px',
            lineHeight: '1.2',
            textShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            Join Our Global Team of Excellence
          </h1>
          <p style={{
            fontSize: 'clamp(16px, 2.5vw, 20px)',
            maxWidth: '800px',
            margin: '0 auto 40px',
            lineHeight: '1.6',
            color: '#E0F2FE',
            fontWeight: '400',
            padding: '0 20px'
          }}>
            Build your career with an industry-leading BPO that empowers businesses worldwide through exceptional talent and innovative outsourcing solutions
          </p>
          <button
            onClick={() => document.getElementById('jobs-section')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: '#6EE7B7',
              color: '#0C4A6E',
              border: 'none',
              padding: '16px 40px',
              fontSize: '15px',
              fontWeight: '700',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              boxShadow: '0 4px 14px rgba(110, 231, 183, 0.4)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}
          >
            View Open Positions
          </button>
        </div>
      </div>

      {/* Why Work With Us Section */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'start', marginBottom: '60px' }}>
          <div>
            <p style={{
              color: '#0EA5E9',
              fontSize: '15px',
              fontWeight: '700',
              marginBottom: '20px',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>
              Why Choose Lifted Horizon
            </p>
            <h2 style={{
              fontSize: 'clamp(32px, 5vw, 44px)',
              fontWeight: '700',
              color: '#1E293B',
              marginBottom: '24px',
              lineHeight: '1.2'
            }}>
              Where Talent Meets Opportunity
            </h2>
          </div>
          <div>
            <p style={{
              fontSize: '17px',
              color: '#475569',
              lineHeight: '1.8',
              marginBottom: '24px'
            }}>
              At Lifted Horizon Outsourcing, we believe exceptional service starts with exceptional people. We're not just looking for employees, we're building partnerships with talented professionals who want to make a real impact in the global BPO industry.
            </p>
            <p style={{
              fontSize: '17px',
              color: '#475569',
              lineHeight: '1.8'
            }}>
              Join a team that values innovation, celebrates diversity, and invests in your professional growth. Whether you're launching your career or taking it to the next level, Lifted Horizon offers the environment, support, and opportunities you need to thrive.
            </p>
          </div>
        </div>

        {/* Benefits Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
          <div>
            <div style={{
              fontSize: '56px',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '20px'
            }}>
              01.
            </div>
            <h3 style={{
              fontSize: '22px',
              fontWeight: '700',
              color: '#1E293B',
              marginBottom: '18px'
            }}>
              Dynamic Work Culture
            </h3>
            <p style={{
              fontSize: '16px',
              color: '#64748B',
              lineHeight: '1.8'
            }}>
              Experience a workplace where collaboration drives success. We foster an environment of open communication, continuous learning, and mutual respect. Every voice matters, every idea is valued, and every milestone is celebrated.
            </p>
          </div>

          <div>
            <div style={{
              fontSize: '56px',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '20px'
            }}>
              02.
            </div>
            <h3 style={{
              fontSize: '22px',
              fontWeight: '700',
              color: '#1E293B',
              marginBottom: '18px'
            }}>
              Diversity & Inclusion
            </h3>
            <p style={{
              fontSize: '16px',
              color: '#64748B',
              lineHeight: '1.8'
            }}>
              Lifted Horizon is proud to be an equal opportunity employer. We build teams that reflect the global markets we serve, embracing diverse backgrounds, perspectives, and experiences. Your unique talents aren't just accepted, they're essential.
            </p>
          </div>

          <div>
            <div style={{
              fontSize: '56px',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '20px'
            }}>
              03.
            </div>
            <h3 style={{
              fontSize: '22px',
              fontWeight: '700',
              color: '#1E293B',
              marginBottom: '18px'
            }}>
              Comprehensive Benefits
            </h3>
            <p style={{
              fontSize: '16px',
              color: '#64748B',
              lineHeight: '1.8'
            }}>
              We offer competitive compensation packages with performance-based incentives, flexible work arrangements, continuous professional development programs, health and wellness benefits, and a clear path for career progression.
            </p>
          </div>
        </div>
      </div>

      {/* Jobs Section */}
      <div id="jobs-section" style={{ backgroundColor: 'white', padding: '80px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{
              fontSize: 'clamp(32px, 5vw, 42px)',
              fontWeight: '700',
              color: '#1E293B',
              marginBottom: '16px'
            }}>
              Current Openings
            </h2>
            <p style={{
              fontSize: '18px',
              color: '#64748B',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Explore opportunities across departments and find your perfect role
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: window.innerWidth > 768 ? '280px 1fr' : '1fr',
            gap: '30px',
            alignItems: 'start'
          }}>
            {/* Filters Sidebar */}
            <div style={{ width: '100%' }}>
              <div style={{
                position: 'relative',
                marginBottom: '24px',
                width: '100%'
              }}>
                <Search size={20} style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#94A3B8',
                  zIndex: 1
                }} />
                <input
                  type="text"
                  placeholder="Search positions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    width: '100%',
                    height: '48px',
                    border: '2px solid #E2E8F0',
                    borderRadius: '8px',
                    padding: '0 14px 0 46px',
                    fontSize: '15px',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <h4 style={{
                  fontSize: '14px',
                  fontWeight: '700',
                  color: '#475569',
                  marginBottom: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Department
                </h4>
                <div style={{ background: '#F8FAFC', borderRadius: '8px', padding: '8px' }}>
                  {departments.map(dept => (
                    <label key={dept} style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '10px 12px',
                      cursor: 'pointer',
                      borderRadius: '6px',
                      background: selectedDepartment === dept ? '#E0F2FE' : 'transparent'
                    }}>
                      <input
                        type="radio"
                        name="department"
                        value={dept}
                        checked={selectedDepartment === dept}
                        onChange={(e) => setSelectedDepartment(e.target.value)}
                        style={{ marginRight: '10px', accentColor: '#0EA5E9' }}
                      />
                      <span style={{
                        fontSize: '15px',
                        color: selectedDepartment === dept ? '#0C4A6E' : '#64748B',
                        textTransform: 'capitalize',
                        fontWeight: selectedDepartment === dept ? '600' : '400'
                      }}>
                        {dept === 'all' ? 'All Departments' : dept}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{
                  fontSize: '14px',
                  fontWeight: '700',
                  color: '#475569',
                  marginBottom: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Location
                </h4>
                <div style={{ background: '#F8FAFC', borderRadius: '8px', padding: '8px' }}>
                  {locations.map(loc => (
                    <label key={loc} style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '10px 12px',
                      cursor: 'pointer',
                      borderRadius: '6px',
                      background: selectedLocation === loc ? '#E0F2FE' : 'transparent'
                    }}>
                      <input
                        type="radio"
                        name="location"
                        value={loc}
                        checked={selectedLocation === loc}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        style={{ marginRight: '10px', accentColor: '#0EA5E9' }}
                      />
                      <span style={{
                        fontSize: '15px',
                        color: selectedLocation === loc ? '#0C4A6E' : '#64748B',
                        textTransform: 'capitalize',
                        fontWeight: selectedLocation === loc ? '600' : '400'
                      }}>
                        {loc === 'all' ? 'All Locations' : loc}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Jobs List */}
            <div>
              {Object.entries(groupedJobs).map(([department, deptJobs]) => (
                <div key={department} style={{ marginBottom: '40px' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    marginBottom: '24px',
                    flexWrap: 'wrap'
                  }}>
                    <h3 style={{
                      fontSize: '20px',
                      fontWeight: '700',
                      color: '#1E293B'
                    }}>
                      {department}
                    </h3>
                    <span style={{
                      background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
                      color: 'white',
                      padding: '6px 14px',
                      borderRadius: '20px',
                      fontSize: '13px',
                      fontWeight: '700'
                    }}>
                      {deptJobs.length} {deptJobs.length === 1 ? 'position' : 'positions'}
                    </span>
                  </div>

                  {deptJobs.map(job => (
                    <div
                      key={job.id}
                      style={{
                        border: '2px solid #E2E8F0',
                        borderRadius: '12px',
                        padding: '24px',
                        marginBottom: '18px',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                        background: 'white'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#0EA5E9';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(14, 165, 233, 0.15)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#E2E8F0';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '20px', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, minWidth: '250px' }}>
                          <h4 style={{
                            fontSize: '20px',
                            fontWeight: '700',
                            color: '#0EA5E9',
                            marginBottom: '14px'
                          }}>
                            {job.title}
                          </h4>
                          <div style={{
                            display: 'flex',
                            gap: '16px',
                            fontSize: '14px',
                            color: '#64748B',
                            flexWrap: 'wrap',
                            alignItems: 'center'
                          }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}>
                              <MapPin size={16} color="#0EA5E9" />
                              {job.location}
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}>
                              <Briefcase size={16} color="#0EA5E9" />
                              {job.experience}
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500' }}>
                              <Clock size={16} color="#0EA5E9" />
                              {job.type}
                            </span>
                          </div>
                        </div>
                        <div style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-end',
                          gap: '12px'
                        }}>
                          <span style={{
                            fontSize: '13px',
                            color: '#94A3B8',
                            fontWeight: '500'
                          }}>
                            {job.postedDays} days ago
                          </span>
                          <a
                            href="https://liftedhorizonbpo.com/apply"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: 'none' }}
                          >
                            <button style={{
                              background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
                              color: 'white',
                              border: 'none',
                              width: '44px',
                              height: '44px',
                              borderRadius: '50%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                              boxShadow: '0 4px 12px rgba(14, 165, 233, 0.3)'
                            }}>
                              <ArrowRight size={22} />
                            </button>
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}

              {filteredJobs.length === 0 && (
                <div style={{
                  textAlign: 'center',
                  padding: '60px 20px',
                  background: '#F8FAFC',
                  borderRadius: '12px'
                }}>
                  <p style={{ fontSize: '20px', color: '#94A3B8', marginBottom: '12px' }}>No positions found</p>
                  <p style={{ fontSize: '16px', color: '#CBD5E1' }}>Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareersPage;