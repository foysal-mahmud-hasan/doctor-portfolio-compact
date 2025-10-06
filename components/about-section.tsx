export function AboutSection() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold mb-6 text-primary">About Me</h2>
        <div className="space-y-4 text-foreground/90 leading-relaxed">
          <p>
            I am a board-certified internal medicine physician passionate about delivering personalized,
            patient-centered care. My approach combines the latest medical research with a deep understanding of each
            patient's unique needs and circumstances.
          </p>
          <p>
            With over 15 years of clinical experience, I specialize in preventive medicine, chronic disease management,
            and comprehensive primary care. I believe in empowering patients through education and collaborative
            decision-making.
          </p>
          <p>
            Currently, I serve as an attending physician at Metropolitan Medical Center, where I also mentor medical
            residents and contribute to clinical research initiatives focused on improving patient outcomes in
            underserved communities.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 pt-4">
        <div className="p-6 rounded-lg bg-card border border-border">
          <h3 className="text-xl font-semibold mb-3 text-primary">Specializations</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Preventive Medicine & Wellness</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Chronic Disease Management</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Cardiovascular Health</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Diabetes Care</span>
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-lg bg-card border border-border">
          <h3 className="text-xl font-semibold mb-3 text-primary">Certifications</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>American Board of Internal Medicine</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Advanced Cardiac Life Support (ACLS)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Clinical Research Certification</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
