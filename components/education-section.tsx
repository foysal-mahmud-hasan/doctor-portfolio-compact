import { Card, CardContent } from "@/components/ui/card"

const education = [
  {
    degree: "Doctor of Medicine (M.D.)",
    institution: "Harvard Medical School",
    location: "Boston, MA",
    year: "2005",
    honors: "Magna Cum Laude",
  },
  {
    degree: "Bachelor of Science in Biology",
    institution: "Stanford University",
    location: "Stanford, CA",
    year: "2001",
    honors: "Summa Cum Laude",
  },
  {
    degree: "Internal Medicine Residency",
    institution: "Johns Hopkins Hospital",
    location: "Baltimore, MD",
    year: "2005-2008",
    honors: "Chief Resident",
  },
  {
    degree: "Fellowship in Preventive Medicine",
    institution: "Mayo Clinic",
    location: "Rochester, MN",
    year: "2008-2010",
    honors: "",
  },
]

export function EducationSection() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-primary">Education & Training</h2>

      <div className="space-y-6">
        {education.map((item, index) => (
          <Card key={index} className="border-l-4 border-l-primary hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{item.degree}</h3>
                  <p className="text-lg text-foreground/90 mb-1">{item.institution}</p>
                  <p className="text-sm text-muted-foreground">{item.location}</p>
                </div>
                <span className="text-sm font-medium text-primary whitespace-nowrap">{item.year}</span>
              </div>
              {item.honors && (
                <div className="mt-3 pt-3 border-t border-border">
                  <span className="text-sm text-secondary font-medium">{item.honors}</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
