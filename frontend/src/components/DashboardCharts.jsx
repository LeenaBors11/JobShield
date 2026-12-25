import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

import {
  ChartPie,
  TrendingUp
} from "lucide-react";


// ==========================================
// GENERATE LAST 7 DAYS DATA
// ==========================================

function getTrendData(analyses) {

  const getDateKey = (date) => {

    const year = date.getFullYear();

    const month = String(
      date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
      date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;

  };

  const days = [];

  for (let i = 6; i >= 0; i--) {

    const date = new Date();

    date.setDate(date.getDate() - i);

    days.push({

      key: getDateKey(date),

      date: date.toLocaleDateString("en-IN", {

        day: "numeric",

        month: "short"

      }),

      analyses: 0

    });

  }

  analyses.forEach((item) => {

    if (!item.created_at) return;

    const date = new Date(item.created_at);

    if (Number.isNaN(date.getTime())) return;

    const dateKey = getDateKey(date);

    const matchingDay = days.find(
      day => day.key === dateKey
    );

    if (matchingDay) {

      matchingDay.analyses += 1;

    }

  });

  return days;

}


// ==========================================
// DASHBOARD CHARTS COMPONENT
// ==========================================

function DashboardCharts({

  stats,

  analyses = []

}) {


  // Risk Distribution Data

  const riskData = [

    {

      name: "Low Risk",

      value: stats.lowRisk,

      color: "#22c55e"

    },

    {

      name: "Medium Risk",

      value: stats.mediumRisk,

      color: "#eab308"

    },

    {

      name: "High Risk",

      value: stats.highRisk,

      color: "#ef4444"

    }

  ].filter(item => item.value > 0);


  // Analysis Trend Data

  const trendData = getTrendData(analyses);


  // Tooltip Styling

  const tooltipStyle = {

    backgroundColor: "#0f172a",

    border: "1px solid #334155",

    borderRadius: "10px",

    color: "#ffffff"

  };


  return (

    <section className="mb-10">

      {/* Section Heading */}

      <div className="mb-5">

        <h2 className="text-2xl font-bold">

          Analysis Insights

        </h2>

        <p className="mt-2 text-sm text-slate-400">

          Visual overview of your job fraud assessments.

        </p>

      </div>


      <div className="grid grid-cols-1
                      lg:grid-cols-2 gap-6">


        {/* RISK DISTRIBUTION CHART */}

        <div className="bg-slate-900 border
                        border-slate-800 rounded-2xl
                        p-6 min-w-0">

          <div className="flex items-center gap-3">

            <ChartPie
              size={24}
              className="text-blue-400"
            />

            <h3 className="text-xl font-semibold">

              Risk Distribution

            </h3>

          </div>

          <p className="mt-2 text-sm text-slate-400">

            Breakdown of saved analyses by risk level.

          </p>


          {riskData.length > 0 ? (

            <div className="relative h-[300px] mt-5">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <PieChart>

                  <Pie

                    data={riskData}

                    dataKey="value"

                    nameKey="name"

                    cx="50%"

                    cy="45%"

                    innerRadius="50%"

                    outerRadius="75%"

                    paddingAngle={3}

                    stroke="none"

                  >

                    {riskData.map((item) => (

                      <Cell

                        key={item.name}

                        fill={item.color}

                      />

                    ))}

                  </Pie>

                  <Tooltip

                    contentStyle={tooltipStyle}

                    itemStyle={{ color: "#ffffff" }}

                    formatter={(value) => [
                      `${value} analyses`,
                      "Count"
                    ]}

                  />

                  <Legend

                    verticalAlign="bottom"

                    iconType="circle"

                    formatter={(value) => (

                      <span className="text-slate-300">

                        {value}

                      </span>

                    )}

                  />

                </PieChart>

              </ResponsiveContainer>

            </div>

          ) : (

            <div className="h-[300px] flex
                            flex-col items-center
                            justify-center text-slate-500">

              <ChartPie size={48} />

              <p className="mt-4">

                No analysis data available.

              </p>

            </div>

          )}

        </div>


        {/* ANALYSIS TREND CHART */}

        <div className="bg-slate-900 border
                        border-slate-800 rounded-2xl
                        p-6 min-w-0">

          <div className="flex items-center gap-3">

            <TrendingUp

              size={24}

              className="text-blue-400"

            />

            <h3 className="text-xl font-semibold">

              Analysis Trends

            </h3>

          </div>

          <p className="mt-2 text-sm text-slate-400">

            Number of analyses over the last 7 days.

          </p>


          <div className="h-[300px] mt-5">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <LineChart

                data={trendData}

                margin={{

                  top: 15,

                  right: 15,

                  left: -20,

                  bottom: 10

                }}

              >

                <CartesianGrid

                  strokeDasharray="3 3"

                  stroke="#334155"

                  vertical={false}

                />

                <XAxis

                  dataKey="date"

                  stroke="#94a3b8"

                  tick={{ fontSize: 11 }}

                  tickLine={false}

                  axisLine={false}

                />

                <YAxis

                  stroke="#94a3b8"

                  allowDecimals={false}

                  domain={[0, "auto"]}

                  tick={{ fontSize: 12 }}

                  tickLine={false}

                  axisLine={false}

                />

                <Tooltip

                  contentStyle={tooltipStyle}

                  labelStyle={{ color: "#ffffff" }}

                  itemStyle={{ color: "#60a5fa" }}

                  cursor={{ stroke: "#475569" }}

                />

                <Line

                  type="monotone"

                  dataKey="analyses"

                  name="Total Analyses"

                  stroke="#3b82f6"

                  strokeWidth={3}

                  dot={{

                    r: 4,

                    fill: "#60a5fa"

                  }}

                  activeDot={{ r: 7 }}

                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

    </section>

  );

}

export default DashboardCharts;