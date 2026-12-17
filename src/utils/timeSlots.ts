import type { TimeSlot, DoctorSchedule } from '@/types/appointment';

/**
 * Convert 12-hour time format (10:30 AM) to 24-hour format (10:30:00)
 */
export function convertTo24Hour(time12: string): string {
  const match = time12.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return time12;
  
  let [, hours, minutes, period] = match;
  let hour = parseInt(hours, 10);
  
  if (period.toUpperCase() === 'PM' && hour !== 12) {
    hour += 12;
  } else if (period.toUpperCase() === 'AM' && hour === 12) {
    hour = 0;
  }
  
  return `${String(hour).padStart(2, '0')}:${minutes}:00`;
}

/**
 * Convert 24-hour time (10:30 or 10:30:00) to 12-hour format (10:30 AM)
 */
export function convertTo12Hour(time24: string): string {
  const [hoursStr, minutesStr] = time24.split(':');
  const hours = parseInt(hoursStr, 10);
  const minutes = minutesStr || '00';
  
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  
  return `${displayHours}:${minutes} ${period}`;
}

/**
 * Generate time slots for a doctor's schedule
 */
export function generateDoctorSlots(
  date: Date,
  schedule: DoctorSchedule
): TimeSlot[] {
  const dayOfWeek = date.getDay();
  
  // Check if doctor works on this day
  if (!schedule.workingDays.includes(dayOfWeek)) {
    return [];
  }
  
  // Check if doctor is on leave
  const dateStr = formatDateToISO(date);
  if (schedule.leaves?.includes(dateStr)) {
    return [];
  }
  
  const slots: TimeSlot[] = [];
  const [startHour, startMin] = schedule.startTime.split(':').map(Number);
  const [endHour, endMin] = schedule.endTime.split(':').map(Number);
  
  const startMinutes = startHour * 60 + startMin;
  const endMinutes = endHour * 60 + endMin;
  
  for (let currentMinutes = startMinutes; currentMinutes < endMinutes; currentMinutes += schedule.slotDuration) {
    const hour = Math.floor(currentMinutes / 60);
    const minute = currentMinutes % 60;
    const time24 = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00`;
    const time12 = convertTo12Hour(time24);
    
    // Check if this slot is during break time
    const isBreakTime = schedule.breakTimes?.some(breakTime => {
      const [breakStartH, breakStartM] = breakTime.start.split(':').map(Number);
      const [breakEndH, breakEndM] = breakTime.end.split(':').map(Number);
      const breakStart = breakStartH * 60 + breakStartM;
      const breakEnd = breakEndH * 60 + breakEndM;
      return currentMinutes >= breakStart && currentMinutes < breakEnd;
    });
    
    if (isBreakTime) continue;
    
    slots.push({
      id: `${dateStr}-${time24}`,
      time: time12,
      time24,
      available: true,
      booked: false,
    });
  }
  
  return slots;
}

/**
 * Format date to ISO string (YYYY-MM-DD)
 */
export function formatDateToISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Parse ISO date string to Date object
 */
export function parseISODate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Check if a date is in the past
 */
export function isPastDate(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const compareDate = new Date(date);
  compareDate.setHours(0, 0, 0, 0);
  return compareDate < today;
}

/**
 * Check if a date is available for booking
 */
export function isDateAvailable(
  date: Date,
  schedule: DoctorSchedule
): boolean {
  if (isPastDate(date)) return false;
  
  const dayOfWeek = date.getDay();
  if (!schedule.workingDays.includes(dayOfWeek)) return false;
  
  const dateStr = formatDateToISO(date);
  if (schedule.leaves?.includes(dateStr)) return false;
  
  return true;
}

/**
 * Get display text for a date
 */
export function formatDisplayDate(dateStr: string): string {
  const date = parseISODate(dateStr);
  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

/**
 * Filter out unavailable and past slots
 */
export function filterAvailableSlots(slots: TimeSlot[], date: string): TimeSlot[] {
  const now = new Date();
  const isToday = formatDateToISO(now) === date;
  
  if (!isToday) {
    return slots.filter(slot => slot.available && !slot.booked);
  }
  
  // For today, filter out past time slots
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  return slots.filter(slot => {
    if (!slot.available || slot.booked) return false;
    
    const [hours, minutes] = slot.time24.split(':').map(Number);
    const slotMinutes = hours * 60 + minutes;
    
    // Add 30 minute buffer for today's slots
    return slotMinutes > currentMinutes + 30;
  });
}

/**
 * Mock doctor schedules for development
 * In production, this would come from the backend API
 */
export const MOCK_DOCTOR_SCHEDULES: Record<string, DoctorSchedule> = {
  'doc-dr-chakor-vora': {
    doctorId: 'doc-dr-chakor-vora',
    doctorName: 'Dr. Chakor Vora',
    workingDays: [1, 2, 3, 4, 5, 6], // Monday to Saturday
    startTime: '09:30',
    endTime: '18:00',
    slotDuration: 30,
    breakTimes: [
      { start: '13:00', end: '14:00' }
    ],
    leaves: [],
  },
  'doc-dr-shefali-deshpande': {
    doctorId: 'doc-dr-shefali-deshpande',
    doctorName: 'Dr. Shefali Deshpande',
    workingDays: [1, 2, 3, 4, 5], // Monday to Friday
    startTime: '10:00',
    endTime: '17:30',
    slotDuration: 30,
    breakTimes: [
      { start: '13:30', end: '14:30' }
    ],
    leaves: [],
  },
  'doc-dr-parnavi-kherade': {
    doctorId: 'doc-dr-parnavi-kherade',
    doctorName: 'Dr. Parnavi Kherade',
    workingDays: [1, 2, 3, 4, 5], // Monday to Friday
    startTime: '10:00',
    endTime: '17:00',
    slotDuration: 45,
    breakTimes: [
      { start: '13:00', end: '14:00' }
    ],
    leaves: [],
  },
  'doc-dr-reena-anto-johnson': {
    doctorId: 'doc-dr-reena-anto-johnson',
    doctorName: 'Dr. Reena Anto Johnson',
    workingDays: [1, 2, 3, 4, 5, 6], // Monday to Saturday
    startTime: '09:00',
    endTime: '17:00',
    slotDuration: 30,
    breakTimes: [
      { start: '13:00', end: '14:00' }
    ],
    leaves: [],
  },
  'doc-purva-sharma': {
    doctorId: 'doc-purva-sharma',
    doctorName: 'Purva Sharma',
    workingDays: [1, 2, 3, 4, 5], // Monday to Friday
    startTime: '10:00',
    endTime: '17:00',
    slotDuration: 45,
    breakTimes: [
      { start: '13:00', end: '14:00' }
    ],
    leaves: [],
  },
};

/**
 * Get doctor schedule by ID
 */
export function getDoctorSchedule(doctorId: string): DoctorSchedule | null {
  return MOCK_DOCTOR_SCHEDULES[doctorId] || null;
}
