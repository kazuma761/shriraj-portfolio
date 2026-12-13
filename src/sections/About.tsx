import { about } from '@/content/site';
import { Label } from '@/components/ui';
import { ScrollChars, WordsPullUp } from '@/components/motion';

export function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <div className="about-card noise">
          <Label center>About</Label>
          <WordsPullUp segments={about.heading} className="about-h" />
          <ScrollChars text={about.body} className="about-p" />
        </div>
      </div>
    </section>
  );
}
