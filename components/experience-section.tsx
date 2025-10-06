import { Card, CardContent } from "@/components/ui/card"

const experiences = [
  {
    title: "Senior Attending Physician",
    organization: "Massachusetts General Hospital",
    location: "Boston, MA",
    period: "2015 - Present",
    description:
      "Leading a team of residents and medical students while providing comprehensive internal medicine care. Specializing in preventive medicine and chronic disease management.",
  },
  {
    title: "Associate Physician",
    organization: "Brigham and Women's Hospital",
    location: "Boston, MA",
    period: "2010 - 2015",
    description:
      "Provided patient-centered care in outpatient and inpatient settings. Developed innovative care protocols for diabetes and cardiovascular disease prevention.",
  },
  {
    title: "Clinical Instructor",
    organization: "Harvard Medical School",
    location: "Boston, MA",
    period: "2012 - Present",
    description:
      "Teaching medical students and residents in clinical settings. Developing curriculum for evidence-based medicine and patient communication.",
  },
  {
    title: "Medical Director",
    organization: "Community Health Initiative",
    location: "Boston, MA",
    period: "2016 - Present",
    description:
      "Overseeing community health programs focused on underserved populations. Implementing preventive care strategies and health education initiatives.",
  },
]

export function ExperienceSection() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-primary">Professional Experience</h2>

      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-xl font-semibold">{exp.title}</h3>
                  <p className="text-lg text-foreground/90">{exp.organization}</p>
                  <p className="text-sm text-muted-foreground">{exp.location}</p>
                </div>
                <span className="text-sm font-medium text-primary whitespace-nowrap">{exp.period}</span>
              </div>
              <p className="text-foreground/80 leading-relaxed text-pretty">{exp.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
