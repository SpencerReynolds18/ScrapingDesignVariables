import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { RadioGroupItem } from "@/components/ui/radio-group"
import { Container, Package, MoreHorizontal } from "lucide-react"

interface TemplateCardProps {
  title: string
  description?: string
  icon: "container" | "package" | "more"
  selected?: boolean
  recommended?: boolean
  onClick?: () => void
  value: string
}

export function TemplateCard({
  title,
  description,
  icon,
  selected = false,
  recommended = false,
  onClick,
  value,
}: TemplateCardProps) {
  const IconComponent = {
    container: Container,
    package: Package,
    more: MoreHorizontal,
  }[icon]

  return (
    <Card
      className={`cursor-pointer transition-all bg-white ${
        selected
          ? "border-2 border-[#a87ff3] shadow-elevation-04"
          : "border border-transparent shadow-elevation-04"
      }`}
      onClick={onClick}
    >
      <CardHeader className="p-3">
        <div className="flex items-center gap-2">
          <div className="h-[34px] w-[34px] flex items-center justify-center">
            <IconComponent className="h-8 w-8 text-[#323130]" />
          </div>
          <div className="flex-1 flex items-center gap-1.5">
            <div className="flex-1">
              <h3 className="text-base font-semibold text-[#242424] leading-[22px]">
                {title}
              </h3>
            </div>
            {recommended && (
              <div className="bg-[#f8f3fb] border border-[#cfafe7] rounded-[3.737px] px-1.5 py-0.5">
                <span className="text-[8px] font-bold text-[#7f349f] uppercase leading-[13px]">
                  Recommended
                </span>
              </div>
            )}
            <div className="h-[18px] w-[18px] flex items-center justify-center">
              <RadioGroupItem value={value} />
            </div>
          </div>
        </div>
      </CardHeader>
      {description && (
        <CardContent className="px-3 pb-3 pt-0">
          <p className="text-sm text-[#292827] leading-5">{description}</p>
        </CardContent>
      )}
    </Card>
  )
}
