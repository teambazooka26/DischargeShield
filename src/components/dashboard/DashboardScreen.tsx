import React, { useState } from 'react';
import { DischargeData } from '../../types/discharge';
import { useTranslation } from 'react-i18next';
import { 
  Heart, 
  Activity, 
  Pill, 
  User, 
  Stethoscope, 
  Calendar,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Beaker,
  Phone,
  Scale,
  Apple,
  MapPin
} from 'lucide-react';

interface DashboardScreenProps {
  data: DischargeData;
}

export function DashboardScreen({ data }: DashboardScreenProps) {
  const { t } = useTranslation();
  const [completedActions, setCompletedActions] = useState<Set<string>>(new Set());

  const toggleAction = (id: string) => {
    const next = new Set(completedActions);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setCompletedActions(next);
  };

  const getIcon = (type: string) => {
    switch(type) {
      case 'pill': return <Pill className="w-4 h-4" />;
      case 'activity': return <Activity className="w-4 h-4" />;
      case 'heart': return <Heart className="w-4 h-4" />;
      case 'lab': return <Beaker className="w-4 h-4" />;
      case 'phone': return <Phone className="w-4 h-4" />;
      case 'weight': return <Scale className="w-4 h-4" />;
      default: return <CheckCircle2 className="w-4 h-4" />;
    }
  };

  const remainingActions = data.todaysActions.length - completedActions.size;

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Patient / Diagnosis Card */}
          <div className="bg-surface dark:bg-ink border border-border dark:border-ink-3 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[11px] font-bold text-blue-mid dark:text-blue-400 uppercase tracking-widest">
                {t('dashboard.simplifiedCarePlan')}
              </span>
              <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                <Heart className="w-4 h-4 text-blue-mid dark:text-blue-400" />
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-ink dark:text-surface mb-1">
              {data.diagnosisTitle}
            </h1>
            <p className="text-ink-4 dark:text-ink-3 text-sm mb-6">
              {data.diagnosisSubtitle}
            </p>

            <p className="text-[15px] text-ink-3 dark:text-ink-3/90 leading-relaxed mb-8">
              {data.admissionDetails}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-border dark:border-ink-3">
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-ink-4 dark:text-ink-4 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-ink-4 dark:text-ink-4 font-bold mb-0.5">{t('dashboard.patient')}</p>
                  <p className="text-sm font-semibold text-ink dark:text-surface">{data.patientName}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Stethoscope className="w-4 h-4 text-ink-4 dark:text-ink-4 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-ink-4 dark:text-ink-4 font-bold mb-0.5">{t('dashboard.dischargedFrom')}</p>
                  <p className="text-sm font-semibold text-ink dark:text-surface">{data.doctorName}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-ink-4 dark:text-ink-4 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-ink-4 dark:text-ink-4 font-bold mb-0.5">{t('dashboard.dischargeDate')}</p>
                  <p className="text-sm font-semibold text-ink dark:text-surface">{data.dischargeDate}</p>
                </div>
              </div>
            </div>

            <p className="text-[12px] text-ink-4 dark:text-ink-4 mt-6">
              {t('dashboard.basedOn')}
            </p>
          </div>

          {/* Today's Actions Card */}
          <div className="bg-surface dark:bg-ink border border-border dark:border-ink-3 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-xl font-bold text-ink dark:text-surface">{t('dashboard.todaysActions')}</h2>
              <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-mid dark:text-blue-400 text-[11px] font-bold rounded-full">
                {t('dashboard.remaining', { count: remainingActions })}
              </span>
            </div>
            <p className="text-[13px] text-ink-4 dark:text-ink-3 mb-6">{t('dashboard.checkOff')}</p>

            <div className="flex flex-col gap-2">
              {data.todaysActions.map((action, idx) => {
                const isCompleted = completedActions.has(action.id);
                return (
                  <div 
                    key={action.id}
                    onClick={() => toggleAction(action.id)}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-surface-2 dark:border-ink-2 hover:border-blue-200 dark:hover:border-blue-900/50 cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-green shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-ink-4 dark:text-ink-3 group-hover:text-blue-mid dark:group-hover:text-blue-400 shrink-0" />
                      )}
                      <span className={`text-[15px] font-medium transition-colors ${
                        isCompleted ? 'text-ink-4 dark:text-ink-4 line-through decoration-ink-4/30' : 'text-ink dark:text-surface'
                      }`}>
                        {action.text}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-end sm:justify-start gap-2 mt-3 sm:mt-0 pl-9 sm:pl-0 opacity-70">
                      <span className="text-xs font-semibold text-ink-4 dark:text-ink-3 tracking-wider">{action.time}</span>
                      <div className="text-ink-4 dark:text-ink-3">
                        {getIcon(action.iconType)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Emergency Card */}
          <div className="bg-red-bg dark:bg-[#3b1212] border-l-4 border-red-200 dark:border-red-900/50 rounded-2xl p-6 shadow-sm relative overflow-hidden">
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white dark:bg-red-900/30 border border-red-100 dark:border-red-900/50 rounded-xl flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-red dark:text-red-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-red dark:text-red-400">{t('dashboard.whenToCall')}</h3>
                  <p className="text-[13px] text-red-900/80 dark:text-red-400/80 mt-0.5">{t('dashboard.dontWait')}</p>
                </div>
              </div>
            </div>

            <ul className="flex flex-col gap-3 mb-6">
              {data.emergencySigns.map((sign, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-red shrink-0 mt-2"></div>
                  <span className="text-[14px] font-medium text-red-900 dark:text-red-300 leading-relaxed">{sign}</span>
                </li>
              ))}
            </ul>

            <button className="flex items-center justify-center gap-2 bg-red hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-colors shadow-sm">
              <Phone className="w-4 h-4" />
              {t('dashboard.callEmergencyBtn')}
            </button>
          </div>

          {/* Medicine Schedule Card */}
          <div className="bg-surface dark:bg-ink border border-border dark:border-ink-3 rounded-2xl p-6 shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center shrink-0">
                <Pill className="w-5 h-5 text-blue-mid dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-ink dark:text-surface mb-0.5">{t('dashboard.medicineSchedule')}</h2>
                <p className="text-[13px] text-ink-4 dark:text-ink-3">{t('dashboard.medicineSub')}</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-[14px] text-ink dark:text-surface">
                <thead className="text-[11px] font-bold text-ink-4 dark:text-ink-4 uppercase tracking-wider border-b border-border dark:border-ink-3">
                  <tr>
                    <th className="pb-3 px-2">{t('dashboard.thMedicine')}</th>
                    <th className="pb-3 px-2 min-w-[60px]">{t('dashboard.thDose')}</th>
                    <th className="pb-3 px-2 min-w-[120px]">{t('dashboard.thWhen')}</th>
                    <th className="pb-3 px-2 min-w-[150px]">{t('dashboard.thPurpose')}</th>
                    <th className="pb-3 px-2 min-w-[120px]">{t('dashboard.thImportant')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border dark:divide-ink-3">
                  {data.medicines.map((med, idx) => (
                    <tr key={idx} className="hover:bg-surface-2 dark:hover:bg-ink-2/50 transition-colors">
                      <td className="py-4 px-2 font-semibold">
                        {med.name.includes('(') ? (
                          <>
                            {med.name.split('(')[0]}<br/>
                            <span className="text-[12px] font-normal text-ink-4">({med.name.split('(')[1]}</span>
                          </>
                        ) : med.name}
                      </td>
                      <td className="py-4 px-2 font-medium">{med.dose}</td>
                      <td className="py-4 px-2 text-ink-3 dark:text-ink-3/90">{med.when}</td>
                      <td className="py-4 px-2 text-ink-3 dark:text-ink-3/90">{med.purpose}</td>
                      <td className="py-4 px-2">
                        {med.isUnclear ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-bg dark:bg-amber-900/30 text-amber dark:text-amber-400 text-xs font-semibold border border-amber-border dark:border-amber-900/50">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            {t('dashboard.unclear')}
                          </span>
                        ) : (
                          <span className="text-ink-3 dark:text-ink-3/90">{med.important}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-ink-4 dark:text-ink-4 pt-4 mt-2 border-t border-border dark:border-ink-3 leading-relaxed">
              {t('dashboard.medicineFooter')}
            </p>
          </div>

          {/* Follow-Up Appointments Card */}
          <div className="bg-surface dark:bg-ink border border-border dark:border-ink-3 rounded-2xl p-6 shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center shrink-0">
                <Stethoscope className="w-5 h-5 text-blue-mid dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-ink dark:text-surface mb-0.5">{t('dashboard.followUp')}</h2>
                <p className="text-[13px] text-ink-4 dark:text-ink-3">{t('dashboard.followUpSub')}</p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {data.followUps.map((appt, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row justify-between gap-4 p-4 rounded-xl border border-surface-2 dark:border-ink-2">
                  <div className="flex flex-col gap-1 w-full sm:w-2/3">
                    <span className="text-[11px] font-bold text-ink-4 uppercase tracking-wider">{appt.type}</span>
                    <span className="text-[15px] font-bold text-ink dark:text-surface">{appt.doctor}</span>
                    
                    <div className={`flex items-start gap-2 mt-2 p-2.5 rounded-lg ${appt.isLocationUnclear ? 'bg-amber-bg dark:bg-amber-900/20 text-amber-900 dark:text-amber-400' : 'text-ink-4 dark:text-ink-3'}`}>
                      {appt.isLocationUnclear ? <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber dark:text-amber-400" /> : <MapPin className="w-4 h-4 shrink-0 mt-0.5" />}
                      <span className="text-[13px] leading-relaxed">{appt.location}</span>
                    </div>
                    
                    <p className="text-[13px] text-ink-4 dark:text-ink-3 mt-2">{appt.purpose}</p>
                  </div>
                  <div className="flex flex-col items-start sm:items-end sm:text-right shrink-0">
                    <span className="text-[14px] font-bold text-ink dark:text-surface">{appt.date}</span>
                    {appt.isTimeUnclear ? (
                       <span className="inline-flex items-center gap-1 mt-1 text-[13px] font-medium text-amber dark:text-amber-400">
                         <AlertTriangle className="w-3.5 h-3.5" />
                         {appt.time}
                       </span>
                    ) : (
                      <span className="text-[13px] text-ink-4 dark:text-ink-3 mt-1 font-medium">{appt.time}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>



        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* This Week / Timeline */}
          <div className="bg-surface dark:bg-ink border border-border dark:border-ink-3 rounded-2xl p-6 shadow-sm">
            <div className="flex items-start gap-4 mb-8">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-blue-mid dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-ink dark:text-surface mb-0.5">{t('dashboard.thisWeek')}</h2>
                <p className="text-[13px] text-ink-4 dark:text-ink-3 leading-tight">{t('dashboard.upcomingTasks')}</p>
              </div>
            </div>

            <div className="flex flex-col relative pl-6">
              {/* Timeline continuous vertical line */}
              <div className="absolute left-[39px] top-2 bottom-6 w-px bg-border dark:bg-ink-3 z-0"></div>

              {data.thisWeek.map((event, idx) => (
                <div key={idx} className="flex items-start gap-6 pb-8 relative z-10 group">
                  <div className="w-8 h-8 rounded-full bg-surface text-ink-navbar dark:bg-ink dark:text-surface border-2 border-border dark:border-ink-3 flex items-center justify-center shrink-0 group-hover:border-blue-mid dark:group-hover:border-blue-400 transition-colors">
                    {getIcon(event.iconType)}
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full pt-1.5 gap-2">
                    <p className="text-[14px] font-medium text-ink dark:text-surface leading-snug max-w-[200px]">{event.text}</p>
                    <span className="text-[12px] font-bold text-ink-4 dark:text-ink-4">{event.day}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Diet Guidelines Card */}
          <div className="bg-surface dark:bg-ink border border-border dark:border-ink-3 rounded-2xl p-6 shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center shrink-0">
                <Apple className="w-5 h-5 text-blue-mid dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-ink dark:text-surface mb-0.5">{t('dashboard.dietGuidelines')}</h2>
                <p className="text-[13px] text-ink-4 dark:text-ink-3">{t('dashboard.simpleChanges')}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-4 h-4 text-green" />
                  <span className="text-[13px] font-bold text-ink dark:text-surface">{t('dashboard.encouraged')}</span>
                </div>
                {data.diet.encouraged.map((item, idx) => {
                  const [bold, rest] = item.split(' — ');
                  return (
                    <div key={idx} className="flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full bg-green shrink-0 mt-2"></div>
                      <p className="text-[13px] text-ink-3 dark:text-ink-4 leading-relaxed">
                        <strong className="font-semibold text-ink dark:text-surface">{bold}</strong>
                        {rest ? ` — ${rest}` : ''}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red font-bold text-[14px] leading-none mb-0.5">✕</span>
                  <span className="text-[13px] font-bold text-ink dark:text-surface">{t('dashboard.avoid')}</span>
                </div>
                {data.diet.avoid.map((item, idx) => {
                  const [bold, rest] = item.split(' — ');
                  return (
                    <div key={idx} className="flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full bg-red shrink-0 mt-2"></div>
                      <p className="text-[13px] text-ink-3 dark:text-ink-4 leading-relaxed">
                        <strong className="font-semibold text-ink dark:text-surface">{bold}</strong>
                        {rest ? ` — ${rest}` : ''}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-[11px] text-ink-4 dark:text-ink-4 pt-4 border-t border-border dark:border-ink-3 leading-relaxed">
              {t('dashboard.dietFooter')}
            </p>
          </div>

          {/* Activity & Rest Card */}
          <div className="bg-surface dark:bg-ink border border-border dark:border-ink-3 rounded-2xl p-6 shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center shrink-0">
                <Activity className="w-5 h-5 text-blue-mid dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-ink dark:text-surface mb-0.5">{t('dashboard.activityRest')}</h2>
                <p className="text-[13px] text-ink-4 dark:text-ink-3">{t('dashboard.activitySub')}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-4 h-4 text-green" />
                  <span className="text-[13px] font-bold text-ink dark:text-surface">{t('dashboard.youCanDo')}</span>
                </div>
                {data.activity.encouraged.map((item, idx) => {
                  const [bold, rest] = item.split(' — ');
                  return (
                    <div key={idx} className="flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full bg-green shrink-0 mt-2"></div>
                      <p className="text-[13px] text-ink-3 dark:text-ink-4 leading-relaxed">
                        <strong className="font-semibold text-ink dark:text-surface">{bold}</strong>
                        {rest ? ` — ${rest}` : ''}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red font-bold text-[14px] leading-none mb-0.5">✕</span>
                  <span className="text-[13px] font-bold text-ink dark:text-surface">{t('dashboard.avoidForNow')}</span>
                </div>
                {data.activity.avoid.map((item, idx) => {
                  const [bold, rest] = item.split(' — ');
                  return (
                    <div key={idx} className="flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full bg-red shrink-0 mt-2"></div>
                      <p className="text-[13px] text-ink-3 dark:text-ink-4 leading-relaxed">
                        <strong className="font-semibold text-ink dark:text-surface">{bold}</strong>
                        {rest ? ` — ${rest}` : ''}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-[11px] text-ink-4 dark:text-ink-4 pt-4 border-t border-border dark:border-ink-3 leading-relaxed">
              {t('dashboard.activityFooter')}
            </p>
          </div>

          {/* Caregivers Card */}
          <div className="bg-surface dark:bg-ink border border-border dark:border-ink-3 rounded-2xl p-6 shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-blue-mid dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-ink dark:text-surface mb-0.5">{t('dashboard.caregivers')}</h2>
                <p className="text-[13px] text-ink-4 dark:text-ink-3">{t('dashboard.caregiversSub')}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 mb-6">
              {data.caregivers.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg border border-surface-2 dark:border-ink-3 bg-surface-2 dark:bg-ink-2/30">
                  <Heart className="w-4 h-4 text-blue-mid dark:text-blue-400 shrink-0 mt-0.5" />
                  <p className="text-[13px] font-medium text-ink-3 dark:text-ink-3/90 leading-relaxed">
                    {tip.text}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-ink-4 dark:text-ink-4 pt-4 border-t border-border dark:border-ink-3 leading-relaxed">
              {t('dashboard.caregiversFooter')}
            </p>
          </div>

          {/* Important Notes Card */}
          <div className="bg-amber-bg dark:bg-[#3d1a0e] border border-amber-border dark:border-amber-900/50 rounded-2xl p-6 shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 bg-amber-border/50 dark:bg-amber-900/30 rounded-xl flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-amber dark:text-amber-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-amber-900 dark:text-amber-400 mb-0.5">{t('dashboard.importantNotes')}</h2>
                <p className="text-[13px] text-amber-800/80 dark:text-amber-400/80">{t('dashboard.importantNotesSub')}</p>
              </div>
            </div>

            <ul className="flex flex-col gap-3">
              {data.importantTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber shrink-0 mt-2"></div>
                  <span className="text-[14px] font-medium text-amber-900 dark:text-amber-300 leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}
