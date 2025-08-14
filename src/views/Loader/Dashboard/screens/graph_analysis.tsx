"use client"

import { useEffect, useState } from "react"
import { ChevronDown, Medal, RefreshCcw, TrendingUp, X } from "lucide-react"
import DeliveryAgentsGrid from "@view/Loader/Common widgets/agent_grid"
import { BarChart } from "recharts"
import DashboardGraph from "./trending_chartbar"
import Download from '@assets/images/cloud.png';
import Legend from '@assets/images/legend.png';
import { useTheme } from "@view/Loader/Theme Settings/theme_provider"

export default function GraphAndAnalysis() {

  const [selectedRegion, setSelectedRegion] = useState("South Region")
  const [showRegionDropdown, setShowRegionDropdown] = useState(false)

  const regions = ["South Region", "North Region", "East Region", "West Region"]

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <div className="space-y-6">
        <DashboardGraph />

        {/* <div className="low-bg-color rounded-xl p-5 shadow-sm border border-color">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="low-bg-color p-2 rounded-full rounded">
                <img src={Legend} alt="" />
              </div>
              <div>
                <h2 className="font-bold text-gray-800">Top Performing Loaders</h2>
                <p className="text-xs text-gray-500">Loaders Performance</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <button
                  className="flex items-center gap-1 text-sm border px-3 py-1 rounded-md bg-white py-2"
                  onClick={() => setShowRegionDropdown(!showRegionDropdown)}
                >
                  {selectedRegion}
                  <ChevronDown className="h-4 w-4" />
                </button>

                {showRegionDropdown && (
                  <div className="absolute right-0 mt-1 bg-white border rounded-md shadow-md z-10 w-36">
                    {regions.map((region) => (
                      <div
                        key={region}
                        className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                        onClick={() => {
                          setSelectedRegion(region)
                          setShowRegionDropdown(false)
                        }}
                      >
                        {region}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <button className="p-2 rounded-full border bg-white">
                <img src={Download} alt="" />
              </button>
            </div>
          </div>

          <DeliveryAgentsGrid />
        </div> */}
      </div>
    </div>
  )
}
