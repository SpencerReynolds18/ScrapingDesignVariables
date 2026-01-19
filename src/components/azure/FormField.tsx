import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ChevronRight } from "lucide-react"

interface FormFieldProps {
  label: string
  required?: boolean
  type?: "input" | "select" | "radio"
  placeholder?: string
  value?: string
  options?: { label: string; value: string }[]
  radioOptions?: { label: string; value: string }[]
  radioValue?: string
  onRadioChange?: (value: string) => void
  subordinate?: boolean
  linkText?: string
  onLinkClick?: () => void
}

export function FormField({
  label,
  required = false,
  type = "input",
  placeholder,
  value,
  options,
  radioOptions,
  radioValue,
  onRadioChange,
  subordinate = false,
  linkText,
  onLinkClick,
}: FormFieldProps) {
  return (
    <div className="flex gap-2 items-start w-full">
      <div className="w-[240px] flex items-start">
        {subordinate && (
          <div className="h-6 w-[45px] flex items-center justify-end pr-2">
            <ChevronRight className="h-2.5 w-2.5 text-[#A19F9D] rotate-[-90deg]" />
          </div>
        )}
        <div className="flex-1 flex items-start gap-1 py-0.5">
          <Label className="text-sm text-[#323130] leading-[18px]">
            {label}
          </Label>
          {required && (
            <span className="text-sm text-[#A4262C] leading-[18px]">*</span>
          )}
        </div>
      </div>
      <div className="flex-1 flex flex-col gap-1">
        {type === "input" && (
          <Input
            placeholder={placeholder}
            value={value}
            className="h-6 text-sm text-[#323130] placeholder:text-[#605e5c]"
          />
        )}
        {type === "select" && (
          <>
            <Select value={value}>
              <SelectTrigger className="h-6 text-sm text-[#323130]">
                <SelectValue placeholder={placeholder} className="text-[#605e5c]" />
              </SelectTrigger>
              <SelectContent>
                {options?.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {linkText && (
              <a
                href="#"
                onClick={onLinkClick}
                className="text-sm text-[#0078d4] leading-[18px] hover:underline cursor-pointer"
              >
                {linkText}
              </a>
            )}
          </>
        )}
        {type === "radio" && radioOptions && (
          <RadioGroup value={radioValue} onValueChange={onRadioChange}>
            <div className="flex gap-10 items-start py-0.5">
              {radioOptions.map((option) => (
                <div key={option.value} className="flex items-center gap-2">
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label
                    htmlFor={option.value}
                    className="text-sm text-[#323130] leading-[18px] cursor-pointer"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        )}
      </div>
    </div>
  )
}
