interface CourseProgressCardProps {
  completedLessons: number;
  totalLessons: number;
  enrolled: boolean;
  compact?: boolean;
}

function CourseProgressCard({
  completedLessons,
  totalLessons,
  enrolled,
  compact = false,
}: CourseProgressCardProps) {
  const progress =
    enrolled && totalLessons > 0
      ? Math.min(100, Math.round((completedLessons / totalLessons) * 100))
      : 0;
  const lessonSummary = `${completedLessons} leçon${completedLessons === 1 ? "" : "s"} terminée${completedLessons === 1 ? "" : "s"} sur ${totalLessons}.`;

  if (compact) {
    return (
      <div className="course-progress-compact mt-4">
        <div className="course-progress-muted flex justify-between text-[9px] text-[#655e62]">
          <span>Votre progression</span>
          <strong className="text-[10px] text-[#76243E]">{progress}%</strong>
        </div>
        <div
          className="course-progress-track mt-2 h-[5px] overflow-hidden rounded-full bg-[#efebec]"
          role="progressbar"
          aria-label="Progression du cours"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div
            className="h-full rounded-full bg-[#76243E] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="course-progress-muted mt-1 text-[9px] text-[#827c80]">
          {enrolled
            ? lessonSummary
            : "Inscrivez-vous pour suivre votre progression."}
        </p>
      </div>
    );
  }

  return (
    <section className="course-progress-card mt-7 rounded-[20px] border border-[#eee7e9] bg-white p-6 shadow-sm md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#91868b]">
            Votre apprentissage
          </p>
          <h2 className="mt-1 text-lg font-extrabold">
            Continuez là où vous en étiez
          </h2>
        </div>
        <span className="text-2xl font-black text-[#76243E]">{progress}%</span>
      </div>

      <div
        className="course-progress-track mt-5 h-2.5 overflow-hidden rounded-full bg-[#f1ebed]"
        role="progressbar"
        aria-label="Progression du cours"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div
          className="h-full rounded-full bg-[#76243E] transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="course-progress-muted mt-3 text-xs text-[#91868b]">
        {enrolled
          ? lessonSummary
          : "Inscrivez-vous au cours pour suivre votre progression."}
      </p>
    </section>
  );
}

export default CourseProgressCard;
