import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip
} from 'recharts';

// Budget vs Actual Data
const budgetData = [
  { month: 'Jan', budget: 450000, actual: 423000, po: 445000 },
  { month: 'Feb', budget: 520000, actual: 487000, po: 510000 },
  { month: 'Mar', budget: 480000, actual: 465000, po: 475000 },
  { month: 'Apr', budget: 600000, actual: 578000, po: 592000 },
  { month: 'May', budget: 550000, actual: 523000, po: 548000 },
  { month: 'Jun', budget: 650000, actual: 634000, po: 645000 },
];

// Procurement Category Breakdown
const categoryData = [
  { name: 'IT Equipment', value: 35, color: 'hsl(var(--chart-1))' },
  { name: 'Office Supplies', value: 18, color: 'hsl(var(--chart-2))' },
  { name: 'Facilities', value: 22, color: 'hsl(var(--chart-3))' },
  { name: 'Professional Services', value: 15, color: 'hsl(var(--chart-4))' },
  { name: 'Marketing', value: 10, color: 'hsl(var(--chart-5))' },
];

// Cost Savings Trend
const savingsData = [
  { month: 'Jan', costSaving: 45000, costAvoidance: 23000 },
  { month: 'Feb', costSaving: 52000, costAvoidance: 28000 },
  { month: 'Mar', costSaving: 48000, costAvoidance: 31000 },
  { month: 'Apr', costSaving: 61000, costAvoidance: 35000 },
  { month: 'May', costSaving: 55000, costAvoidance: 29000 },
  { month: 'Jun', costSaving: 67000, costAvoidance: 38000 },
];

// Vendor Performance Radar
const vendorPerformanceData = [
  { subject: 'Quality', A: 85, B: 92, C: 78, fullMark: 100 },
  { subject: 'Delivery', A: 88, B: 87, C: 91, fullMark: 100 },
  { subject: 'Price', A: 92, B: 78, C: 85, fullMark: 100 },
  { subject: 'Responsiveness', A: 81, B: 89, C: 76, fullMark: 100 },
  { subject: 'Innovation', A: 75, B: 82, C: 69, fullMark: 100 },
  { subject: 'Compliance', A: 94, B: 91, C: 88, fullMark: 100 },
];

// Custom tooltip for budget chart
const BudgetTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
        <p className="font-medium">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }} className="text-sm">
            {entry.name}: ${entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Custom tooltip for percentage data
const PercentageTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
        <p className="font-medium">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }} className="text-sm">
            {entry.name}: {entry.value}%
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function DataVisualization() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Budget vs Actual Chart */}
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle>Budget vs PO vs Actual Spending</CardTitle>
          <CardDescription>Monthly comparison of procurement spending</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={budgetData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="month" 
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                />
                <Tooltip content={<BudgetTooltip />} />
                <Bar dataKey="budget" fill="hsl(var(--chart-1))" name="Budget" />
                <Bar dataKey="po" fill="hsl(var(--chart-3))" name="PO" />
                <Bar dataKey="actual" fill="hsl(var(--chart-2))" name="Actual" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Procurement by Category</CardTitle>
          <CardDescription>Spending distribution across categories</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<PercentageTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Cost Savings Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Cost Savings Trend</CardTitle>
          <CardDescription>Monthly cost savings and avoidance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={savingsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                <Tooltip content={<BudgetTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="costSaving" 
                  stroke="hsl(var(--chart-1))" 
                  strokeWidth={2}
                  name="Cost Saving"
                />
                <Line 
                  type="monotone" 
                  dataKey="costAvoidance" 
                  stroke="hsl(var(--chart-2))" 
                  strokeWidth={2}
                  name="Cost Avoidance"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Vendor Performance Radar */}
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle>360° Vendor Performance Comparison</CardTitle>
          <CardDescription>Multi-dimensional vendor performance analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={vendorPerformanceData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 100]} 
                  tick={false}
                />
                <Radar 
                  name="Vendor A" 
                  dataKey="A" 
                  stroke="hsl(var(--chart-1))" 
                  fill="hsl(var(--chart-1))" 
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Radar 
                  name="Vendor B" 
                  dataKey="B" 
                  stroke="hsl(var(--chart-2))" 
                  fill="hsl(var(--chart-2))" 
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Radar 
                  name="Vendor C" 
                  dataKey="C" 
                  stroke="hsl(var(--chart-3))" 
                  fill="hsl(var(--chart-3))" 
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}