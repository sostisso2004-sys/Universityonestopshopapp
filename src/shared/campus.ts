// Campus facts used by Victor.
// Checked against molloy.edu, the academic calendar and Hub emails on Dec 21, 2026.

export interface Office {
  name: string;
  what: string;
  phone: string;
  email?: string;
  place?: string;
  hours?: string;
}

export const offices: Office[] = [
  { name: "Public Safety", what: "Emergencies and escorts, 24/7", phone: "516-323-3500", email: "publicsafety@molloy.edu", place: "Maria Regina Annex", hours: "24 hours, every day" },
  { name: "Counseling Center", what: "Free, confidential support", phone: "516-323-3484", email: "counselingcenter@molloy.edu", place: "Public Square 030", hours: "Fall and spring: Mon and Wed 8:30–7, Tue and Thu 8:30–6, Fri 8:30–4:30. January and summer: Mon–Fri 9–5" },
  { name: "The Hub", what: "Registration, billing, financial aid", phone: "516-323-4400", email: "thehub@molloy.edu", place: "Wilbur Arts 103", hours: "Mon and Tue 9–7, Wed to Fri 9–5" },
  { name: "Career Center", what: "Resumes, interviews, internships", phone: "516-323-3470", email: "jobsandinternships@molloy.edu", place: "Public Square 320", hours: "Mon to Fri 9–5. Book on Handshake" },
  { name: "Residence Life", what: "Housing and room repairs", phone: "516-323-3463", email: "residencelife@molloy.edu", place: "Maria Regina Annex" },
  { name: "Health Services", what: "Campus nurse and health forms", phone: "516-323-3467", email: "healthservices@molloy.edu" },
  { name: "Tutoring", what: "Book a subject tutor", phone: "516-323-3451", email: "tutoring@molloy.edu", place: "Public Square 371" },
  { name: "Writing Center", what: "Help with papers", phone: "516-323-3293", email: "writingcenter@molloy.edu", place: "Kellenberg 218A" },
  { name: "Access and Disability", what: "Accommodations", phone: "516-323-3316", email: "access@molloy.edu" },
  { name: "Tech Help Desk", what: "Accounts, Wi-Fi, passwords", phone: "516-323-4800", email: "helpdesk@molloy.edu", hours: "8 AM to 10 PM" },
  { name: "Financial Aid", what: "Grants, loans, aid letters", phone: "516-323-4200", email: "officeoffinancialaid@molloy.edu" },
  { name: "Student Affairs", what: "Clubs and campus life", phone: "516-323-3456", email: "studentaffairs@molloy.edu", place: "Public Square 330" },
];

export const library = { name: "JET Library", phone: "516-323-3910", place: "Kellenberg Hall", learningCommons: "516-323-3296" };

export const keyDates = [
  { date: "2027-01-02", label: "Jan 2", title: "Winter office closure ends", note: "Offices closed Dec 21 to Jan 1" },
  { date: "2027-01-05", label: "Jan 5", title: "Spring bill due", note: "View it now in Lions Den" },
  { date: "2027-01-19", label: "Jan 19", title: "Spring classes begin", note: "" },
  { date: "2027-01-25", label: "Jan 25", title: "Last day to add or drop", note: "Drops leave no mark on your transcript" },
  { date: "2027-02-15", label: "Feb 15", title: "Presidents' Day", note: "University closed" },
  { date: "2027-03-15", label: "Mar 15", title: "Spring recess", note: "No classes through Mar 21" },
  { date: "2027-03-25", label: "Mar 25", title: "Easter recess", note: "University closed through Mar 29" },
];

export const victorContact = { email: "askvictor@lions.molloy.edu", phone: "516-202-6775" };

// Sample data from the original prototype. Not checked with Molloy.
export const dining = [
  { name: "Primepick", place: "Public Square", hours: "Open 24 hours", open: () => true },
  { name: "Anselma Room", place: "Kellenberg Hall", hours: "Weekdays 7–7, weekends 9–5", open: (d: Date) => (isWeekend(d) ? between(d, 9, 17) : between(d, 7, 19)) },
  { name: "Starbucks", place: "Public Square", hours: "Weekdays 7–7", open: (d: Date) => !isWeekend(d) && between(d, 7, 19) },
];

function isWeekend(d: Date) {
  return d.getDay() === 0 || d.getDay() === 6;
}
function between(d: Date, from: number, to: number) {
  return d.getHours() >= from && d.getHours() < to;
}

export const student = {
  name: "Eduardo",
  year: "Junior, Class of 2028",
  majors: "Finance, Business Analytics, Economics",
  gpa: "4.0",
};

export interface Course {
  code: string;
  name: string;
  teacher: string;
  days: number[]; // 0 = Sunday. Empty means online, any time
  time?: string;
  end?: string;
  room: string;
  credits: number;
  grade: string;
}

export const courses: Course[] = [
  { code: "ENG 2380", name: "Techniques of Business Writing", teacher: "Patricia Rossi", days: [2], time: "8:00 AM", end: "8:55", room: "K207", credits: 1, grade: "A" },
  { code: "MAT 2210", name: "Calculus I", teacher: "Roberta Silver", days: [2, 4], time: "10:05 AM", end: "12:05", room: "W212", credits: 4, grade: "A" },
  { code: "ECO 3010", name: "Real World Economics", teacher: "Peter D'Antonio", days: [2, 4], time: "5:00 PM", end: "6:25", room: "Online, live", credits: 3, grade: "A" },
  { code: "ECO 3200H", name: "Global Economics & Finance", teacher: "Michael Betzag", days: [2], time: "6:35 PM", end: "9:25", room: "C111", credits: 3, grade: "A" },
  { code: "ENG 2900H", name: "Modern Minds", teacher: "Jeffry Massey", days: [4], time: "6:35 PM", end: "9:25", room: "W212", credits: 3, grade: "A" },
  { code: "BUS 4600", name: "Business Internship I", teacher: "Andrienne Caroll Conlon", days: [], room: "Canvas", credits: 1, grade: "A" },
  { code: "FIN 2510", name: "Personal Finance Planning", teacher: "Jerome Dantone", days: [], room: "Canvas", credits: 1, grade: "A" },
];
