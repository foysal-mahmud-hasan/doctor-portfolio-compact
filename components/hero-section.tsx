import Image from "next/image"

export function HeroSection() {
  return (
    <div className="space-y-6">
      {/* Doctor's Image */}
      <div className="relative w-48 h-48 mx-auto lg:mx-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-2xl" />
        <Image
          src="/professional-doctor-portrait.png"
          alt="Dr. Sarah Mitchell"
          width={192}
          height={192}
          className="relative rounded-full object-cover border-4 border-primary/20"
        />
      </div>

      {/* Name and Title */}
      <div className="space-y-2">
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-balance">Dr. Sarah Mitchell</h1>
        <p className="text-lg text-primary font-medium">Board Certified Internal Medicine</p>
      </div>

      {/* Bio */}
      <p className="text-muted-foreground leading-relaxed text-pretty">
        Dedicated to providing compassionate, evidence-based care with over 15 years of experience in internal medicine
        and preventive health.
      </p>
    </div>
  )
}
