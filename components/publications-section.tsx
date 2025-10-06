import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"

const publications = [
  {
    title: "Preventive Strategies in Cardiovascular Disease: A Comprehensive Review",
    journal: "New England Journal of Medicine",
    year: "2023",
    authors: "Mitchell S., Johnson R., Williams K.",
    link: "#",
  },
  {
    title: "Impact of Lifestyle Interventions on Type 2 Diabetes Management",
    journal: "JAMA Internal Medicine",
    year: "2022",
    authors: "Mitchell S., Chen L., Anderson M.",
    link: "#",
  },
  {
    title: "Patient-Centered Care Models in Primary Care Settings",
    journal: "Annals of Internal Medicine",
    year: "2021",
    authors: "Mitchell S., Thompson J.",
    link: "#",
  },
  {
    title: "Evidence-Based Approaches to Chronic Disease Prevention",
    journal: "The Lancet",
    year: "2020",
    authors: "Mitchell S., Davis P., Rodriguez A.",
    link: "#",
  },
  {
    title: "Health Disparities in Preventive Care: Addressing the Gap",
    journal: "American Journal of Public Health",
    year: "2019",
    authors: "Mitchell S., Brown T., Lee S.",
    link: "#",
  },
  {
    title: "Integrating Technology in Patient Care: Opportunities and Challenges",
    journal: "Journal of General Internal Medicine",
    year: "2018",
    authors: "Mitchell S., Kumar V.",
    link: "#",
  },
]

export function PublicationsSection() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <h2 className="text-3xl font-bold text-primary">Publications & Research</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {publications.map((pub, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow group cursor-pointer">
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold mb-3 leading-snug text-balance group-hover:text-primary transition-colors">
                {pub.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-2">{pub.authors}</p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <div>
                  <p className="text-sm font-medium text-secondary">{pub.journal}</p>
                  <p className="text-xs text-muted-foreground mt-1">{pub.year}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
