import { Button } from "@/components/ui/button"

export function FooterBar() {
  return (
    <div className="absolute bottom-0 h-14 left-0 w-full bg-white border-t shadow-inner-stroke">
      <div className="flex items-center gap-2 px-5 py-4">
        <Button className="bg-[#0078D4] text-white hover:bg-[#005A9E] h-9 px-5 py-1 text-sm font-semibold rounded-[2px]">
          Next: Review additional settings
        </Button>
        <Button
          variant="outline"
          className="bg-white border border-[#8a8886] text-[#323130] hover:bg-gray-50 h-9 px-5 py-1 text-sm font-semibold rounded-[2px]"
        >
          Cancel
        </Button>
      </div>
    </div>
  )
}
