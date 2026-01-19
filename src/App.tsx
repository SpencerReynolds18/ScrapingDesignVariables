import { useState } from "react"
import { SiteHeader } from "./components/azure/SiteHeader"
import { BreadcrumbBar } from "./components/azure/BreadcrumbBar"
import { BladeHeader } from "./components/azure/BladeHeader"
import { TemplateCard } from "./components/azure/TemplateCard"
import { FormField } from "./components/azure/FormField"
import { FooterBar } from "./components/azure/FooterBar"
import { RadioGroup } from "./components/ui/radio-group"

function App() {
  const [selectedSource, setSelectedSource] = useState("container-image")
  const [registryType, setRegistryType] = useState("azure")
  const [inboundTraffic, setInboundTraffic] = useState("none")

  return (
    <div className="relative bg-white w-full min-h-screen shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
      <SiteHeader />
      <BreadcrumbBar />
      <BladeHeader />

      {/* Main Content */}
      <div className="absolute left-5 top-[132px] pb-20 flex flex-col gap-10 w-[728px]">
        {/* Deployment Source Section */}
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-[#292827] leading-5">
            Deployment source
          </h2>
          <RadioGroup value={selectedSource} onValueChange={setSelectedSource}>
            <div className="flex gap-5 items-start">
              <TemplateCard
                title="Container image"
                description="Bring your own container registry or build a container from a Dockerfile."
                icon="container"
                selected={selectedSource === "container-image"}
                recommended={true}
                onClick={() => setSelectedSource("container-image")}
                value="container-image"
              />
              <TemplateCard
                title="Quickstart image"
                description="Create a basic container app with a default HelloWorld quickstart image."
                icon="package"
                selected={selectedSource === "quickstart-image"}
                onClick={() => setSelectedSource("quickstart-image")}
                value="quickstart-image"
              />
              <TemplateCard
                title="More options"
                icon="more"
                onClick={() => {}}
                value="more-options"
              />
            </div>
          </RadioGroup>
        </div>

        {/* Image Source Section */}
        {selectedSource === "container-image" && (
          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold text-[#323130] leading-5">
              Image source
            </h2>
            <div className="flex flex-col gap-4">
              <FormField
                label="Registry type"
                required
                type="radio"
                radioOptions={[
                  { label: "Azure Container Registry", value: "azure" },
                  {
                    label: "Docker Hub or other registries",
                    value: "docker",
                  },
                ]}
                radioValue={registryType}
                onRadioChange={setRegistryType}
              />
              <FormField
                label="Subscription"
                required
                type="select"
                placeholder="Default subscription"
                options={[
                  { label: "Default subscription", value: "default" },
                ]}
              />
              <FormField
                label="Registry"
                required
                type="select"
                placeholder="contosoAzureContainerRegistry"
                options={[
                  {
                    label: "contosoAzureContainerRegistry",
                    value: "contoso",
                  },
                ]}
              />
              <FormField
                label="Image"
                required
                type="select"
                placeholder="contosoAppImage"
                options={[{ label: "contosoAppImage", value: "app" }]}
              />
              <FormField
                label="Image tag"
                required
                type="select"
                placeholder="latest"
                options={[{ label: "latest", value: "latest" }]}
              />
            </div>
          </div>
        )}

        {/* Inbound Traffic Section */}
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-[#323130] leading-5">
            Inbound traffic
          </h2>
          <FormField
            label="Allow from"
            type="radio"
            radioOptions={[
              { label: "None", value: "none" },
              { label: "External", value: "external" },
              { label: "Internal", value: "internal" },
            ]}
            radioValue={inboundTraffic}
            onRadioChange={setInboundTraffic}
          />
        </div>

        {/* Project Details Section */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <h2 className="text-sm font-semibold text-[#323130] leading-5">
              Project details
            </h2>
            <p className="text-sm text-[#323130] leading-[18px]">
              Your subscription manages resource creation and costs, while
              resource groups organize your resources.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <FormField
              label="Subscription"
              required
              type="select"
              placeholder="Default subscription"
              options={[
                { label: "Default subscription", value: "default" },
              ]}
            />
            <FormField
              label="Resource group"
              required
              subordinate
              type="select"
              placeholder="Select a resource group"
              options={[
                { label: "Select a resource group", value: "select" },
              ]}
              linkText="Create new resource group"
            />
            <FormField
              label="Container app name"
              required
              type="input"
              placeholder="Defaultname_image_name"
            />
            <FormField
              label="Container App environment"
              required
              type="select"
              placeholder=""
              options={[]}
              linkText="Create new environment"
            />
            <FormField
              label="Region"
              required
              type="select"
              placeholder="Central US"
              options={[{ label: "Central US", value: "central" }]}
            />
          </div>
        </div>
      </div>

      <FooterBar />
    </div>
  )
}

export default App
