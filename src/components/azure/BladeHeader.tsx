import { X, MoreVertical } from "lucide-react"

export function BladeHeader() {
  return (
    <div className="absolute h-16 left-0 top-[68px] w-full bg-white">
      <div className="flex items-center justify-between px-5 py-2">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-semibold text-[#323130] leading-8">
            Create container app
          </h1>
          <div className="h-8 w-8 flex items-center justify-center cursor-pointer">
            <MoreVertical className="h-4 w-4 text-[#323130]" />
          </div>
        </div>
        <div className="h-3.5 w-3.5 cursor-pointer">
          <X className="h-3.5 w-3.5 text-black" />
        </div>
      </div>
    </div>
  )
}
