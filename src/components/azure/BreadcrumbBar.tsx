import { ChevronRight } from "lucide-react"

export function BreadcrumbBar() {
  return (
    <div className="absolute h-7 left-0 top-10 w-full bg-white">
      <div className="flex items-center gap-2 px-5 py-2">
        <a href="#" className="text-sm text-[#0078d4] leading-5 hover:underline">
          Home
        </a>
        <ChevronRight className="h-2.5 w-2.5 text-[#605E5C]" />
        <a href="#" className="text-sm text-[#0078d4] leading-5 hover:underline">
          Container Apps
        </a>
      </div>
    </div>
  )
}
