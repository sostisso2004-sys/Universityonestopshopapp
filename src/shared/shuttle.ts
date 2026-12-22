// Shuttle timetable shared by Victor.
// Each entry is [leaves Molloy, leaves the other stop]. null means return trip only.
export type RouteId = "rvc" | "hempstead" | "mall";
export type DayGroup = "monThu" | "fri" | "satSun";
export type Trip = [string | null, string];

export const shuttle: Record<RouteId, { name: string; short: string; trips: Record<DayGroup, Trip[]> }> = {
  rvc: {
    name: "RVC LIRR station",
    short: "RVC station",
    trips: {
      monThu: [["6:40 AM", "7:00 AM"], ["7:10 AM", "7:20 AM"], ["7:20 AM", "7:35 AM"], ["7:45 AM", "8:00 AM"], ["8:15 AM", "8:30 AM"], ["8:40 AM", "8:55 AM"], ["9:30 AM", "9:45 AM"], ["10:00 AM", "10:15 AM"], ["10:40 AM", "10:55 AM"], ["11:10 AM", "11:20 AM"], ["11:40 AM", "11:55 AM"], ["12:00 PM", "12:15 PM"], ["12:40 PM", "12:55 PM"], ["1:00 PM", "1:15 PM"], ["1:30 PM", "1:45 PM"], ["2:00 PM", "2:15 PM"], ["2:30 PM", "2:45 PM"], ["3:00 PM", "3:15 PM"], ["3:30 PM", "3:45 PM"], ["4:00 PM", "4:30 PM"], ["4:45 PM", "5:00 PM"], ["5:15 PM", "5:30 PM"], ["5:50 PM", "6:05 PM"], ["6:20 PM", "6:30 PM"], ["6:45 PM", "7:00 PM"], ["7:10 PM", "7:20 PM"], ["7:25 PM", "7:40 PM"], ["8:00 PM", "8:15 PM"], ["8:30 PM", "8:45 PM"], ["9:00 PM", "9:15 PM"], ["9:30 PM", "9:45 PM"], ["10:00 PM", "10:15 PM"], ["10:30 PM", "10:45 PM"]],
      fri: [["6:40 AM", "7:00 AM"], ["7:10 AM", "7:20 AM"], ["7:20 AM", "7:35 AM"], ["7:45 AM", "8:00 AM"], ["8:15 AM", "8:30 AM"], ["8:40 AM", "8:55 AM"], ["9:30 AM", "9:45 AM"], ["10:00 AM", "10:15 AM"], ["10:40 AM", "10:55 AM"], ["11:10 AM", "11:20 AM"], ["11:40 AM", "11:55 AM"], ["12:00 PM", "12:15 PM"], ["12:40 PM", "12:55 PM"], ["1:00 PM", "1:15 PM"], ["1:30 PM", "1:45 PM"], ["2:00 PM", "2:15 PM"], ["2:30 PM", "2:45 PM"], ["3:00 PM", "3:15 PM"], ["3:30 PM", "3:45 PM"], ["4:00 PM", "4:30 PM"], ["4:45 PM", "5:00 PM"], ["5:15 PM", "5:30 PM"], ["5:45 PM", "6:00 PM"], ["7:00 PM", "7:10 PM"], ["8:10 PM", "8:20 PM"], ["9:30 PM", "9:40 PM"]],
      satSun: [["12:00 PM", "12:15 PM"], ["1:45 PM", "2:00 PM"], ["3:30 PM", "3:45 PM"]],
    },
  },
  hempstead: {
    name: "Hempstead Transit Center",
    short: "Hempstead",
    trips: {
      monThu: [["6:45 AM", "7:00 AM"], ["7:15 AM", "7:30 AM"], ["7:45 AM", "8:00 AM"], ["8:15 AM", "8:35 AM"], ["8:50 AM", "9:10 AM"], ["9:25 AM", "9:40 AM"], ["10:00 AM", "10:15 AM"], ["10:30 AM", "10:50 AM"], ["11:20 AM", "11:45 AM"], ["12:00 PM", "12:15 PM"], ["12:30 PM", "12:45 PM"], ["1:20 PM", "1:45 PM"], ["2:15 PM", "2:45 PM"], ["3:30 PM", "4:00 PM"], ["4:40 PM", "5:05 PM"], ["5:25 PM", "5:35 PM"], ["5:50 PM", "6:00 PM"], ["6:15 PM", "6:30 PM"], ["6:50 PM", "7:15 PM"], ["7:30 PM", "8:00 PM"], ["8:15 PM", "8:45 PM"]],
      fri: [["6:45 AM", "7:00 AM"], ["7:15 AM", "7:30 AM"], ["7:45 AM", "8:00 AM"], ["8:15 AM", "8:35 AM"], ["8:50 AM", "9:10 AM"], ["9:25 AM", "9:40 AM"], ["10:00 AM", "10:15 AM"], ["10:30 AM", "10:50 AM"], ["11:20 AM", "11:45 AM"], ["12:00 PM", "12:15 PM"], ["12:30 PM", "12:45 PM"], ["1:20 PM", "1:45 PM"], ["2:15 PM", "2:45 PM"], ["3:30 PM", "4:00 PM"], ["4:40 PM", "5:05 PM"], ["5:25 PM", "5:35 PM"]],
      satSun: [],
    },
  },
  mall: {
    name: "Mall and Target",
    short: "Mall",
    trips: {
      monThu: [],
      fri: [["6:10 PM", "6:30 PM"], ["7:20 PM", "7:45 PM"], ["8:30 PM", "9:00 PM"]],
      satSun: [["11:00 AM", "11:30 AM"], ["12:30 PM", "1:00 PM"], ["2:30 PM", "3:00 PM"], [null, "4:15 PM"]],
    },
  },
};
