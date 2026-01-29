"use client"

import * as React from "react"
import { Pie, PieChart, Cell } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

const chartData = [
  { source: "Direct", users: 450, fill: "var(--color-direct)" },
  { source: "Social", users: 320, fill: "var(--color-social)" },
  { source: "Search", users: 280, fill: "var(--color-search)" },
  { source: "Referral", users: 150, fill: "var(--color-referral)" },
]

const chartConfig = {
  users: {
    label: "Users",
  },
  direct: {
    label: "Direct",
    color: "hsl(var(--chart-1))",
  },
  social: {
    label: "Social",
    color: "hsl(var(--chart-2))",
  },
  search: {
    label: "Search",
    color: "hsl(var(--chart-3))",
  },
  referral: {
    label: "Referral",
    color: "hsl(var(--chart-4))",
  },
}

export function SourceChart() {
  const [isClient, setIsClient] = React.useState(false)

  React.useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return null
  }
  
  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[300px]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="users"
          nameKey="source"
          innerRadius={60}
          strokeWidth={5}
        >
           {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
         <ChartLegend content={<ChartLegendContent nameKey="source" />} />
      </PieChart>
    </ChartContainer>
  )
}
