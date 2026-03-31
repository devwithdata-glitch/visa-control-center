import { useNavigate, Navigate } from 'react-router-dom';
import { useVisaFlow } from '../../context/VisaFlowContext';
import { getRecommendations } from '../../engine/recommendation';
import { ArrowRight } from 'lucide-react';

export default function Step3Results() {
  const navigate = useNavigate();
  const { flowData } = useVisaFlow();

  if (!flowData.goal) {
    return <Navigate to="/start" replace />;
  }

  const resultData = getRecommendations(flowData);
  const rankings = resultData?.rankings || [];
  
  if (!rankings || rankings.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', fontFamily: 'Helvetica, Arial, sans-serif' }}>
        <h2>No evaluation results available</h2>
        <p>Return and ensure profile inputs are defined.</p>
        <button onClick={() => navigate('/start/profile')} style={{ padding: '0.8rem 2rem', marginTop: '1rem', background: '#000', color: '#fff', border: 'none', cursor: 'pointer' }}>
          Return to Profile
        </button>
      </div>
    );
  }

  const bestMatch = rankings[0];

  const getJobPortal = (countryName) => {
    switch (countryName) {
      case 'Germany': return 'https://www.make-it-in-germany.com';
      case 'United Kingdom': return 'https://www.gov.uk/find-a-job';
      case 'Canada': return 'https://www.jobbank.gc.ca';
      default: return 'https://www.linkedin.com/jobs/';
    }
  };

  const getPrContext = (countryName) => {
    switch (countryName) {
      case 'Canada': return 'Canada utilizes the Express Entry CRS (Comprehensive Ranking System). Scoring above 500 points generally requires maximum language proficiency, a Master’s degree, and prime age (under 30).';
      case 'Australia': return 'Australia relies on the SkillSelect system. You must nominate a profession on the skilled occupation list and pass a rigorous points test prioritizing superior English and local state sponsorship.';
      case 'United Kingdom': return 'The UK doesn\'t have a direct "points-based PR draw" like Canada. You generally need to work on a Tier 2/Skilled Worker visa for 5 uninterrupted years before qualifying for ILR (Indefinite Leave to Remain).';
      case 'Germany': return 'Germany allows transitioned PR (Settlement Permit) usually after 21-33 months of working on an EU Blue Card, provided you can demonstrate German language proficiency (B1/A1 respectively).';
      default: return `${countryName} operates strict immigration quotas prioritizing high-tier documentation and extensive local experience over direct independent entries.`;
    }
  };

  // Shared Styles to enforce a strict Black & White Formal Document Aesthetic
  const docStyle = {
    maxWidth: '850px',
    margin: '3rem auto',
    padding: '4rem 5rem',
    backgroundColor: '#ffffff',
    color: '#000000',
    fontFamily: '"Times New Roman", Times, serif',
    lineHeight: '1.7',
    boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
    borderTop: '8px solid #000'
  };

  const headerStyle = {
    fontFamily: 'Helvetica, Arial, sans-serif',
    borderBottom: '2px solid #000',
    paddingBottom: '1.5rem',
    marginBottom: '2.5rem'
  };

  const sectionLabelStyle = {
    fontFamily: 'Helvetica, Arial, sans-serif',
    fontSize: '1.25rem',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    margin: '3rem 0 1rem 0',
    borderBottom: '1px solid #ccc',
    paddingBottom: '0.5rem'
  };

  const buttonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: '#000',
    color: '#fff',
    border: 'none',
    padding: '1rem 2rem',
    fontSize: '1.1rem',
    fontFamily: 'Helvetica, Arial, sans-serif',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '2rem'
  };

  const WorkLayout = () => (
    <div className="animate-fade-in" style={docStyle}>
      <div style={headerStyle}>
        <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#555', marginBottom: '1rem' }}>Official Evaluation Document</div>
        <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>Work Opportunity Analysis</h1>
        <p style={{ margin: 0, fontSize: '1.2rem', color: '#555' }}>A strategic breakdown of verified international employment prospects.</p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <strong>Applicant Domain:</strong> {flowData.domain.toUpperCase()} <br />
        <strong>Years of Experience:</strong> {flowData.experience} Years <br />
        <strong>Language Bracket:</strong> {flowData.englishLevel.toUpperCase()} <br />
        <strong>Confidence Interval:</strong> {resultData.confidence}
      </div>

      <h2 style={sectionLabelStyle}>1. Primary Recommended Jurisdiction: {bestMatch?.country}</h2>
      <p style={{ fontSize: '1.2rem' }}>
        Based on the profile inputs, <strong>{bestMatch?.country}</strong> represents the highest statistical viability at <strong>{bestMatch?.score}% ({bestMatch?.label})</strong>.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        <div>
          <strong style={{ fontFamily: 'Helvetica, Arial, sans-serif', display: 'block', marginBottom: '0.5rem' }}>Favorable Indicators:</strong>
          <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>
            {bestMatch?.reasons?.map((r, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{r}</li>)}
          </ul>
        </div>
        <div>
          <strong style={{ fontFamily: 'Helvetica, Arial, sans-serif', display: 'block', marginBottom: '0.5rem' }}>Systemic Barriers:</strong>
          <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>
            {bestMatch?.risks?.map((r, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{r}</li>)}
          </ul>
        </div>
      </div>

      <h2 style={sectionLabelStyle}>2. Comparative Analysis (Alternatives)</h2>
      {rankings.slice(1).map((match, i) => (
        <div key={i} style={{ marginBottom: '1.5rem' }}>
          <strong style={{ fontSize: '1.1rem' }}>{i + 1}. {match?.country} — {match?.score}% ({match?.label})</strong>
          <p style={{ margin: '0.2rem 0 0 0', color: '#444' }}>{match?.improvements?.[0] || 'Alternative corporate sponsorship pathway available.'}</p>
        </div>
      ))}

      <h2 style={sectionLabelStyle}>3. Actionable Directives</h2>
      <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>The engine advises the following corrective approaches prior to submitting corporate applications:</p>
      <ul style={{ paddingLeft: '1.2rem' }}>
        {Array.from(new Set(rankings.flatMap(r => r?.improvements || []))).map((imp, idx) => (
          <li key={idx} style={{ marginBottom: '0.5rem' }}>{imp}</li>
        ))}
      </ul>

      <h2 style={sectionLabelStyle}>4. Official Government Portals</h2>
      <p>Sponsorship must strictly adhere to authenticated employer registries. Execute job searches exclusively through authorized domains:</p>
      <a href={getJobPortal(bestMatch?.country)} target="_blank" rel="noreferrer" style={{ fontSize: '1.1rem', color: '#000', fontWeight: 'bold' }}>
        &rarr; {getJobPortal(bestMatch?.country)}
      </a>

      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <button onClick={() => window.open(getJobPortal(bestMatch?.country), '_blank')} style={buttonStyle}>
          Access {bestMatch?.country} Portal <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );

  const PrLayout = () => (
    <div className="animate-fade-in" style={docStyle}>
      <div style={headerStyle}>
        <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#555', marginBottom: '1rem' }}>Official Evaluation Document</div>
        <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>Permanent Residency (PR) Analysis</h1>
        <p style={{ margin: 0, fontSize: '1.2rem', color: '#555' }}>Comparative demographic scoring and long-term residency viability.</p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <strong>Applicant Age:</strong> {flowData.age} <br />
        <strong>Highest Degree:</strong> {flowData.education.toUpperCase()} <br />
        <strong>Skilled Experience:</strong> {flowData.experience} Years <br />
        <strong>Language Score Bracket:</strong> {flowData.englishScore.toUpperCase()}
      </div>

      <h2 style={sectionLabelStyle}>1. Aggregate Summary</h2>
      <p style={{ fontSize: '1.2rem' }}>
        The engine identifies <strong>{bestMatch?.country}</strong> as the optimal PR pathway, currently mapping at a <strong>{bestMatch?.score}% ({bestMatch?.label})</strong> systemic match against standardized matrices.
      </p>

      <h2 style={sectionLabelStyle}>2. Comprehensive Country Evaluations</h2>
      {rankings.map((country, idx) => (
        <div key={idx} style={{ marginBottom: '3rem', borderLeft: '3px solid #000', paddingLeft: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Helvetica, Arial, sans-serif', fontSize: '1.4rem', margin: '0 0 0.5rem 0' }}>{country.country} (Score: {country.score}%)</h3>
          <p style={{ margin: '0 0 1rem 0', fontStyle: 'italic', color: '#444' }}>
            <strong>How PR works here:</strong> {getPrContext(country.country)}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <strong style={{ fontFamily: 'Helvetica, Arial, sans-serif', fontSize: '0.9rem', textTransform: 'uppercase' }}>Profile Alignment</strong>
              <ul style={{ paddingLeft: '1.2rem', margin: '0.5rem 0' }}>
                {country.reasons.map((r, i) => <li key={`r-${i}`}>{r}</li>)}
              </ul>
            </div>
            <div>
              <strong style={{ fontFamily: 'Helvetica, Arial, sans-serif', fontSize: '0.9rem', textTransform: 'uppercase' }}>Points Deficiencies</strong>
              <ul style={{ paddingLeft: '1.2rem', margin: '0.5rem 0' }}>
                {country.risks.length > 0 ? country.risks.map((r, i) => <li key={`rk-${i}`}>{r}</li>) : <li>No critical points deductions mapped.</li>}
              </ul>
            </div>
          </div>

          <strong style={{ fontFamily: 'Helvetica, Arial, sans-serif', fontSize: '0.9rem', textTransform: 'uppercase' }}>Strategic Improvements Required:</strong>
          <ul style={{ paddingLeft: '1.2rem', margin: '0.5rem 0' }}>
            {country.improvements.map((imp, i) => <li key={`imp-${i}`}>{imp}</li>)}
          </ul>
        </div>
      ))}

      <div style={{ textAlign: 'center', marginTop: '3rem', borderTop: '1px solid #ccc', paddingTop: '2rem' }}>
        <p style={{ fontStyle: 'italic', marginBottom: '1.5rem' }}>PR evaluations are strictly mathematical. Navigate to the Visa Wiki to study the precise CRS/Points tables required by these nations.</p>
        <button onClick={() => navigate('/visa-wiki')} style={buttonStyle}>
          Consult PR Point Systems <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );

  const StudyLayout = () => (
    <div className="animate-fade-in" style={docStyle}>
      <div style={headerStyle}>
        <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#555', marginBottom: '1rem' }}>Official Evaluation Document</div>
        <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>Academic Possibility Report</h1>
        <p style={{ margin: 0, fontSize: '1.2rem', color: '#555' }}>A structured assessment of tertiary education acceptance metrics and visa risk.</p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <strong>Current Qualification:</strong> {flowData.qualification.toUpperCase()} <br />
        <strong>Cumulative GPA:</strong> {flowData.gpa} / 4.0 <br />
        <strong>Language Credential:</strong> {flowData.englishTest.toUpperCase()}
      </div>

      <h2 style={sectionLabelStyle}>1. Primary Academic Destination: {bestMatch?.country}</h2>
      <p style={{ fontSize: '1.2rem' }}>
        Based on historic admission thresholds and academic alignment, <strong>{bestMatch?.country}</strong> yields a <strong>{bestMatch?.score}% ({bestMatch?.label})</strong> prospect viability rating.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
        <div>
          <strong style={{ fontFamily: 'Helvetica, Arial, sans-serif', display: 'block', marginBottom: '0.5rem' }}>Academic Strengths:</strong>
          <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>
            {bestMatch?.reasons?.map((r, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{r}</li>)}
          </ul>
        </div>
        <div>
          <strong style={{ fontFamily: 'Helvetica, Arial, sans-serif', display: 'block', marginBottom: '0.5rem' }}>Visa/Admission Risks:</strong>
          <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>
            {bestMatch?.risks?.map((r, i) => <li key={i} style={{ marginBottom: '0.5rem' }}>{r}</li>)}
          </ul>
        </div>
      </div>

      <p style={{ marginTop: '2rem', fontFamily: 'Helvetica, Arial, sans-serif' }}>
        <strong>Estimated Cost Projection per Annum:</strong> {bestMatch?.costRange}
      </p>

      <h2 style={sectionLabelStyle}>2. Comparative Alternative Jurisdictions</h2>
      {rankings.slice(1).map((match, i) => (
        <div key={i} style={{ marginBottom: '1.5rem' }}>
          <strong style={{ fontSize: '1.1rem' }}>{i + 1}. {match?.country} — {match?.score}% ({match?.label})</strong>
          <p style={{ margin: '0.2rem 0 0 0', color: '#444' }}>{match?.improvements?.[0] || 'Viable alternative dependent on institutional acceptance.'}</p>
        </div>
      ))}

      <h2 style={sectionLabelStyle}>3. Pre-Admission Requirements</h2>
      <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>The engine recommends executing these parameters prior to lodging formal university applications:</p>
      <ul style={{ paddingLeft: '1.2rem' }}>
        {Array.from(new Set(rankings.flatMap(r => r?.improvements || []))).map((imp, idx) => (
          <li key={idx} style={{ marginBottom: '0.5rem' }}>{imp}</li>
        ))}
      </ul>

      <div style={{ textAlign: 'center', marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #ccc' }}>
        <button onClick={() => navigate('/opportunity-lab')} style={buttonStyle}>
          Scan Opportunity Lab <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );

  if (flowData.goal === 'work') return <WorkLayout />;
  if (flowData.goal === 'pr') return <PrLayout />;
  return <StudyLayout />;
}
