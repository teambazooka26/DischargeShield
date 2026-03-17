export type AppScreen = 'landing' | 'processing' | 'dashboard' | 'auth' | 'upload' | 'account' | 'sos';

export interface ActionItem {
  id: string;
  text: string;
  time: string;
  iconType: 'pill' | 'activity' | 'heart' | string;
  completed?: boolean;
}

export interface TimelineEvent {
  day: string;
  text: string;
  iconType: 'lab' | 'phone' | 'activity' | 'weight' | string;
}

export interface DietInfo {
  encouraged: string[];
  avoid: string[];
}

export interface MedicineInfo {
  name: string;
  dose: string;
  when: string;
  purpose: string;
  important: string;
  isUnclear?: boolean;
}

export interface FollowUpInfo {
  type: string;
  doctor: string;
  location: string;
  date: string;
  time: string;
  purpose: string;
  isLocationUnclear?: boolean;
  isTimeUnclear?: boolean;
}

export interface CaregiverTip {
  text: string;
}

export interface DischargeData {
  diagnosisTitle: string;
  diagnosisSubtitle: string;
  patientName: string;
  doctorName: string;
  dischargeDate: string;
  admissionDetails: string;
  
  todaysActions: ActionItem[];
  emergencySigns: string[];
  thisWeek: TimelineEvent[];
  diet: DietInfo;
  medicines: MedicineInfo[];
  followUps: FollowUpInfo[];
  activity: DietInfo; // Reusing DietInfo since it's just encouraged/avoid arrays
  caregivers: CaregiverTip[];
  importantTips: string[];
}
