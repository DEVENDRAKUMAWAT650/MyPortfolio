import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const query = `
    query userProfileCalendar($username: String!) {
      matchedUser(username: $username) {
        userCalendar {
          activeYears
          streak
          totalActiveDays
          submissionCalendar
        }
      }
    }
  `;

  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Referer": "https://leetcode.com",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36"
      },
      body: JSON.stringify({
        query,
        variables: { username: "DEVENDRA_KUMAWAT" },
      }),
      cache: "no-store" // Fetch fresh data on every request for live updates
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch from LeetCode" },
        { status: response.status }
      );
    }

    const result = await response.json();
    if (result.errors) {
      return NextResponse.json(
        { error: result.errors[0].message },
        { status: 400 }
      );
    }

    const calendar = result.data?.matchedUser?.userCalendar;
    if (!calendar) {
      return NextResponse.json(
        { error: "User not found or no calendar data" },
        { status: 404 }
      );
    }

    return NextResponse.json(calendar);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
