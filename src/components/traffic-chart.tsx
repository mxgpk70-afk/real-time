"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { date: "2024-07-01", users: 186 },
  { date: "2024-07-02", users: 205 },
  { date: "2024-07-03", users: 220 },
  { date: "2024-07-04", users: 180 },
  { date: "2024-07-05", users: 190 },
  { date: "2024-07-06", users: 200 },
  { date: "2024-07-07", users: 240 },
  { date: "2024-07-08", users: 210 },
  { date: "2024-07-09", users: 300 },
  { date: "2024-07-10", users: 280 },
  { date: "2024-07-11", users: 250 },
  { date: "2024-07-12", users: 310 },
]

const chartConfig = {
  users: {
    label: "Users",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function TrafficChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => {
            const date = new Date(value);
            return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
          }}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Bar dataKey="users" fill="var(--color-users)" radius={8} />
      </BarChart>
    </ChartContainer>
  )
}
