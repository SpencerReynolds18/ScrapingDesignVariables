import { Search, Bell, Settings, HelpCircle, Smile, Filter, Cloud } from "lucide-react"

export function SiteHeader() {
  return (
    <div className="relative h-10 w-full bg-[#0078D4]">
      {/* Hamburger menu */}
      <div className="absolute left-4 top-3 h-4 w-4">
        <div className="h-[9px] w-4">
          <div className="h-full w-full flex items-center justify-center">
            <div className="h-0.5 w-full bg-white"></div>
            <div className="h-0.5 w-full bg-white mt-1"></div>
            <div className="h-0.5 w-full bg-white mt-1"></div>
          </div>
        </div>
      </div>

      {/* Microsoft Azure text */}
      <div className="absolute left-14 top-1/2 -translate-y-1/2">
        <p className="text-base font-semibold text-white leading-[22px]">Microsoft Azure</p>
      </div>

      {/* Search box */}
      <div className="absolute left-1/2 top-1/2 h-7 w-[642px] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 bg-[#b3d6f2] rounded-[2px]"></div>
        <div className="absolute left-2 top-[7px] h-3.5 w-3.5">
          <Search className="h-3.5 w-3.5 text-[#135995]" />
        </div>
        <div className="absolute left-7 top-1/2 -translate-y-1/2 right-[27px]">
          <p className="text-sm text-[#135995] leading-[18px]">Search resources, services and docs</p>
        </div>
      </div>

      {/* Right side icons */}
      <div className="absolute right-[170px] top-3 flex items-center gap-4">
        <Filter className="h-4 w-4 text-white cursor-pointer" />
        <Cloud className="h-4 w-4 text-white cursor-pointer" />
        <div className="relative h-6 w-6 cursor-pointer">
          <Bell className="h-4 w-4 text-white" />
          <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[#005A9E] flex items-center justify-center">
            <span className="text-[10px] text-white leading-[16px]">1</span>
          </div>
        </div>
        <Settings className="h-4 w-4 text-white cursor-pointer" />
        <HelpCircle className="h-4 w-4 text-white cursor-pointer" />
        <Smile className="h-4 w-4 text-white cursor-pointer" />
      </div>

      {/* User control */}
      <div className="absolute right-0 top-0 h-10 w-[170px]">
        <p className="absolute right-[42px] top-1 text-[10px] font-semibold text-white/90 uppercase leading-[14px]">
          CONTOSO
        </p>
        <p className="absolute right-[43px] top-1 text-sm font-semibold text-white leading-5">
          Connie Wilson
        </p>
        <div className="absolute left-[133.5px] top-[6.5px] h-7 w-7 rounded-full bg-gray-300"></div>
      </div>
    </div>
  )
}
