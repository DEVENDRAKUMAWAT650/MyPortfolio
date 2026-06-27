"use client";

import React, { useEffect, useState } from "react";

export default function LeetcodeHeatmap() {
  const [data, setData] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Fetch LeetCode calendar data using our server-side API route
    fetch("/api/leetcode")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((apiData) => {
        if (apiData && apiData.submissionCalendar) {
          const parsed = JSON.parse(apiData.submissionCalendar);
          setData(parsed);
          setStats({
            streak: apiData.streak,
            totalActiveDays: apiData.totalActiveDays,
            activeYears: apiData.activeYears,
          });
        } else {
          console.error("Invalid LeetCode data format:", apiData);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch LeetCode data", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!loading && data && scrollContainerRef.current) {
      // Small timeout ensures the DOM has painted the blocks before scrolling
      setTimeout(() => {
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollLeft = scrollContainerRef.current.scrollWidth;
        }
      }, 50);
    }
  }, [loading, data]);

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center p-8 bg-[#0A0A0A] border border-[#232326] rounded-2xl shadow-sm">
        <div className="animate-pulse flex gap-1 overflow-hidden opacity-50">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1">
              {Array.from({ length: 7 }).map((_, j) => (
                <div key={j} className="w-3 h-3 rounded-sm bg-[#161618]" />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="w-full bg-[#0A0A0A] border border-[#232326] p-6 rounded-2xl shadow-sm overflow-hidden flex flex-col gap-4">
        <div className="flex items-center justify-between w-full">
          <h3 className="text-white text-sm font-semibold flex items-center gap-2">
            <svg className="w-4 h-4 text-[#F7931E]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.536-.536.553-1.387.039-1.901l-2.666-2.577c-1.185-1.184-2.824-1.742-4.631-1.742s-3.446.558-4.631 1.742l-4.319 4.38c-1.185 1.184-1.808 2.766-1.808 4.573s.623 3.389 1.808 4.573l4.332 4.363c1.185 1.184 2.824 1.742 4.631 1.742s3.446-.558 4.631-1.742l2.666-2.577c.514-.514.496-1.365-.039-1.901-.535-.535-1.386-.553-1.9-.038zm1.096-7.839h-9.176c-.733 0-1.326.593-1.326 1.326s.593 1.326 1.326 1.326h9.176c.733 0 1.326-.593 1.326-1.326s-.593-1.326-1.326-1.326z"/>
            </svg>
            LeetCode Submissions
          </h3>
        </div>
        <p className="text-xs text-[#a1a1aa]">
          LeetCode data is currently unavailable. View my submissions directly on{" "}
          <a
            href="https://leetcode.com/u/DEVENDRA_KUMAWAT/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:underline font-medium"
          >
            LeetCode Profile
          </a>.
        </p>
      </div>
    );
  }

  // Helper function to format Date object into local YYYY-MM-DD string without timezone shifts
  const getLocalDateString = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Map timestamps to local dates
  const dateCounts: Record<string, number> = {};
  let totalSubmissions = 0;
  let activeDays = 0;

  for (const [timestamp, count] of Object.entries(data)) {
    const date = new Date(parseInt(timestamp) * 1000);
    const dateStr = getLocalDateString(date);
    dateCounts[dateStr] = count as number;
    totalSubmissions += count as number;
    activeDays++;
  }

  // Generate 53 weeks ending on the Saturday of the current week
  const today = new Date();
  const endDate = new Date(today);
  endDate.setDate(today.getDate() + (6 - today.getDay())); // Set to current Saturday

  const startDate = new Date(endDate);
  startDate.setDate(endDate.getDate() - 53 * 7 + 1); // Sunday 53 weeks ago

  const weeks = [];
  let currentDate = new Date(startDate);

  for (let w = 0; w < 53; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const dateStr = getLocalDateString(currentDate);
      const count = dateCounts[dateStr] || 0;
      week.push({
        date: dateStr,
        count: count,
      });
      currentDate.setDate(currentDate.getDate() + 1);
    }
    weeks.push(week);
  }

  // Compute month labels aligned with week index
  const monthLabels: { text: string; index: number }[] = [];
  let lastMonth = -1;

  weeks.forEach((week, index) => {
    // Parse using local dates
    const parts = week[0].date.split("-");
    const dateObj = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
    const month = dateObj.getMonth();
    if (month !== lastMonth) {
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      // Avoid rendering labels too close to each other
      if (monthLabels.length === 0 || index - monthLabels[monthLabels.length - 1].index > 3) {
        monthLabels.push({ text: monthNames[month], index });
        lastMonth = month;
      }
    }
  });

  return (
    <div className="w-full bg-[#0A0A0A] border border-[#232326] p-6 rounded-2xl shadow-sm overflow-hidden flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full border-b border-[#232326] pb-4">
        <h3 className="text-white text-sm font-semibold flex items-center gap-2">
          <svg className="w-4 h-4 text-[#F7931E]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.536-.536.553-1.387.039-1.901l-2.666-2.577c-1.185-1.184-2.824-1.742-4.631-1.742s-3.446.558-4.631 1.742l-4.319 4.38c-1.185 1.184-1.808 2.766-1.808 4.573s.623 3.389 1.808 4.573l4.332 4.363c1.185 1.184 2.824 1.742 4.631 1.742s3.446-.558 4.631-1.742l2.666-2.577c.514-.514.496-1.365-.039-1.901-.535-.535-1.386-.553-1.9-.038zm1.096-7.839h-9.176c-.733 0-1.326.593-1.326 1.326s.593 1.326 1.326 1.326h9.176c.733 0 1.326-.593 1.326-1.326s-.593-1.326-1.326-1.326z"/>
          </svg>
          LeetCode Submissions
        </h3>
        
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#a1a1aa] font-mono">
          <div>
            <span className="text-white font-bold">{totalSubmissions}</span> submissions in the past year
          </div>
          <div className="hidden sm:block w-1 h-1 bg-[#232326] rounded-full"></div>
          <div>
            Total active days: <span className="text-white font-bold">{stats?.totalActiveDays || activeDays}</span>
          </div>
          <div className="hidden sm:block w-1 h-1 bg-[#232326] rounded-full"></div>
          <div>
            Max streak: <span className="text-white font-bold">{stats?.streak || 0}</span>
          </div>
        </div>
      </div>
      
      <div 
        ref={scrollContainerRef}
        className="w-full overflow-x-auto pb-2 scrollbar-hide scroll-smooth"
      >
        <div className="flex flex-col gap-2 min-w-max">
          {/* Month Labels */}
          <div className="relative h-4 text-[10px] text-[#52525B] font-medium select-none">
            {monthLabels.map((label, idx) => (
              <span 
                key={idx} 
                className="absolute transform -translate-x-1" 
                style={{ left: `${label.index * 16}px` }}
              >
                {label.text}
              </span>
            ))}
          </div>

          {/* Contribution Heatmap Grid */}
          <div className="flex gap-1">
            {weeks.map((week, i) => (
              <div key={i} className="flex flex-col gap-1">
                {week.map((day, j) => {
                  let bg = "bg-[#161618]";
                  let border = "border border-[#232326]";
                  if (day.count > 0) { bg = "bg-[#0e4429]"; border = "border-[#0e4429]"; }
                  if (day.count > 2) { bg = "bg-[#006d32]"; border = "border-[#006d32]"; }
                  if (day.count > 4) { bg = "bg-[#26a641]"; border = "border-[#26a641]"; }
                  if (day.count > 6) { bg = "bg-[#39d353]"; border = "border-[#39d353]"; }
                  
                  return (
                    <div 
                      key={j} 
                      className={`w-3 h-3 rounded-sm ${bg} ${border} transition-colors hover:border-white`}
                      title={`${day.count} submissions on ${day.date}`} 
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
