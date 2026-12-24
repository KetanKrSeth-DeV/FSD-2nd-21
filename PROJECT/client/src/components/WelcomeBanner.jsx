import { Plus, Sparkles } from 'lucide-react';
import { StudyIllustration } from './StudyIllustration.jsx';

export function WelcomeBanner({ onCreate }) {
  return <section className="welcome-banner">
    <div className="welcome-copy">
      <span className="eyebrow"><Sparkles size={14}/> STUDENT DASHBOARD</span>
      <h1>Your study workspace</h1>
      <p>Stay on top of your courses, assignments and deadlines.</p>
      <button className="button primary" onClick={onCreate}><Plus size={18}/> New assignment</button>
    </div>
    <StudyIllustration/>
  </section>;
}
